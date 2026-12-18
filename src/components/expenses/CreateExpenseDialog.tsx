import { useState, useMemo, useEffect, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateExpense, useEditExpense, type ExpenseWithSplits } from "@/hooks/useExpenses";
import { useGamePlayers } from "@/hooks/useGamePlayers";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Check, Equal, Percent, LayoutGrid, DollarSign, X } from "lucide-react";

import { calculateExpenseSplits, expenseSplitsMatch, parseExpenseNumber, type SplitMode } from "./expenseDistribution";

interface CreateExpenseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  expense?: ExpenseWithSplits;
}

const Section = ({ n, title, children, right }: { n: number; title: string; children: ReactNode; right?: ReactNode }) => (
  <section className="space-y-3">
    <div className="flex items-center justify-between gap-2">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-xs text-primary">{n}</span>
        {title}
      </h3>
      {right}
    </div>
    {children}
  </section>
);


export const CreateExpenseDialog = ({ open, onOpenChange, expense }: CreateExpenseDialogProps) => {
  const [description, setDescription] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [paidByPlayerId, setPaidByPlayerId] = useState("");
  const [gameId, setGameId] = useState<string | null>(null);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
  const [splitMode, setSplitMode] = useState<SplitMode>("equal");
  const [customAmounts, setCustomAmounts] = useState<Record<string, string>>({});
  const [totalParts, setTotalParts] = useState("");

  const createExpense = useCreateExpense();
  const editExpense = useEditExpense(expense?.id);
  const mutation = expense ? editExpense : createExpense;

  const { data: allPlayers = [] } = useQuery({
    queryKey: ["all-players"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("players")
        .select("id, name")
        .order("name");
      if (error) throw error;
      return data;
    },
  });

  const { data: games = [] } = useQuery({
    queryKey: ["games-for-expenses"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("games")
        .select("id, name, date")
        .order("date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: gamePlayers = [] } = useGamePlayers(gameId);

  const availablePlayers = useMemo(() => {
    if (gameId && gamePlayers.length > 0) {
      const players = gamePlayers.map((gp) => ({ id: gp.playerId, name: gp.playerName }));
      for (const split of expense?.expense_splits ?? []) {
        if (!players.some(p => p.id === split.player_id)) players.push({ id: split.player_id, name: split.player?.name ?? "Participante" });
      }
      return players;
    }
    return allPlayers;
  }, [gameId, gamePlayers, allPlayers, expense]);

  const payerOptions = useMemo(() => {
    if (gameId && gamePlayers.length > 0) {
      return gamePlayers.map((gp) => ({ id: gp.playerId, name: gp.playerName }));
    }
    return allPlayers;
  }, [gameId, gamePlayers, allPlayers]);

  useEffect(() => {
    if (!open || !expense) return;
    setDescription(expense.description);
    setTotalAmount(String(expense.total_amount));
    setPaidByPlayerId(expense.paid_by_player_id);
    setGameId(expense.game_id);
    setSelectedPlayers(expense.expense_splits.map(s => s.player_id));
    setSplitMode('direct');
    setCustomAmounts(Object.fromEntries(expense.expense_splits.map(s => [s.player_id, String(s.amount)])));
  }, [open, expense]);

  const togglePlayer = (playerId: string) => {
    setSelectedPlayers((prev) =>
      prev.includes(playerId)
        ? prev.filter((id) => id !== playerId)
        : [...prev, playerId]
    );
  };

  const selectAll = () => {
    setSelectedPlayers(availablePlayers.map((p) => p.id));
  };

  const amount = parseExpenseNumber(totalAmount);
  const equalShare = selectedPlayers.length > 0 ? Number((amount / selectedPlayers.length).toFixed(2)) : 0;
  const totalPartsNumber = parseExpenseNumber(totalParts);
  const splits = useMemo(() => calculateExpenseSplits(splitMode, amount, selectedPlayers, customAmounts, totalPartsNumber),
    [splitMode, amount, selectedPlayers, customAmounts, totalPartsNumber]);

  const customTotal = splits.reduce((sum, s) => sum + s.amount, 0);

  // Validation per mode
  const splitValidation = useMemo(() => {
    if (splitMode === "equal") return { valid: true, message: "" };

    if (splitMode === "percentage") {
      const pctSum = selectedPlayers.reduce(
        (sum, pid) => sum + (parseExpenseNumber(customAmounts[pid] || "0") || 0), 0
      );
      const valid = Math.abs(pctSum - 100) < 0.000001;
      return {
        valid,
        message: `Total: ${pctSum.toFixed(1)}% / 100%`,
      };
    }

    if (splitMode === "parts") {
      const assignedParts = selectedPlayers.reduce(
        (sum, pid) => sum + (parseExpenseNumber(customAmounts[pid] || "0") || 0), 0
      );
      if (totalPartsNumber <= 0) {
        return { valid: false, message: "Informe o total de partes" };
      }
      const valid = assignedParts > 0 && Math.abs(assignedParts - totalPartsNumber) < 0.000001;
      return {
        valid,
        message: `Atribuídas: ${assignedParts} / ${totalPartsNumber} partes`,
      };
    }

    // direct
    const valid = expenseSplitsMatch(amount, splits);
    return {
      valid,
      message: `Total: R$ ${customTotal.toFixed(2)} / R$ ${amount.toFixed(2)}`,
    };
  }, [splitMode, selectedPlayers, customAmounts, customTotal, amount, totalPartsNumber, splits]);

  const isValid =
    description.trim() &&
    amount > 0 &&
    paidByPlayerId &&
    selectedPlayers.length > 0 &&
    splitValidation.valid && expenseSplitsMatch(amount, splits);

  const handleSubmit = () => {
    if (!isValid) return;
    mutation.mutate(
      {
        description: description.trim(),
        total_amount: amount,
        paid_by_player_id: paidByPlayerId,
        game_id: gameId,
        splits,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
          resetForm();
        },
      }
    );
  };

  const resetForm = () => {
    setDescription("");
    setTotalAmount("");
    setPaidByPlayerId("");
    setGameId(null);
    setSelectedPlayers([]);
    setSplitMode("equal");
    setCustomAmounts({});
    setTotalParts("");
  };

  const getInputSuffix = (mode: SplitMode) => {
    if (mode === "percentage") return "%";
    if (mode === "parts") return "partes";
    return "";
  };

  const renderSplitInputs = () => {
    if (splitMode === "equal") {
      return (
        <p className="text-sm text-muted-foreground">
          R$ {equalShare.toFixed(2)} por pessoa ({selectedPlayers.length} participante{selectedPlayers.length > 1 ? "s" : ""})
        </p>
      );
    }

    return (
      <div className="space-y-2">
        {/* Total parts input for parts mode */}
        {splitMode === "parts" && (
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Label className="text-sm min-w-[80px]">Total partes</Label>
            <Input
              type="number"
              inputMode="numeric"
              className="h-11 text-base"
              placeholder="ex: 10"
              value={totalParts}
              onChange={(e) => setTotalParts(e.target.value)}
            />
          </div>
        )}

        {selectedPlayers.map((pid) => {
          const player = availablePlayers.find((p) => p.id === pid);
          const split = splits.find((s) => s.player_id === pid);
          const previewAmount = split?.amount ?? 0;

          return (
            <div key={pid} className="flex items-center gap-2">
              <span className="text-sm w-24 shrink-0 truncate">
                {player?.name}
              </span>
              <div className="flex items-center gap-1 flex-1">
                <Input
                  type="text"
                  aria-label={`Parte de ${player?.name ?? "participante"}`}
                  inputMode={splitMode === "parts" ? "numeric" : "decimal"}
                  step={splitMode === "direct" ? "0.01" : "1"}
                  className="h-11 text-base"
                  value={customAmounts[pid] ?? ""}
                  onChange={(e) =>
                    setCustomAmounts((prev) => ({
                      ...prev,
                      [pid]: e.target.value,
                    }))
                  }
                />
                {getInputSuffix(splitMode) && (
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {getInputSuffix(splitMode)}
                  </span>
                )}
              </div>
              {splitMode !== "direct" && (
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  → R$ {previewAmount.toFixed(2)}
                </span>
              )}
            </div>
          );
        })}

        <p className={`text-xs font-medium ${splitValidation.valid ? "text-muted-foreground" : "text-destructive"}`}>
          {splitValidation.message}
        </p>
      </div>
    );
  };

  const [viewportHeight, setViewportHeight] = useState<number | null>(null);
  useEffect(() => {
    if (!open || typeof window === "undefined" || !window.visualViewport) return;
    const vv = window.visualViewport;
    const update = () => setViewportHeight(vv.height);
    update();
    vv.addEventListener("resize", update);
    return () => vv.removeEventListener("resize", update);
  }, [open]);

  const recentGames = useMemo(() => {
    const list = games.slice(0, 10);
    if (gameId && !list.some((g) => g.id === gameId)) {
      const g = games.find((x) => x.id === gameId);
      if (g) list.unshift(g);
    }
    return list;
  }, [games, gameId]);

  const formatGame = (g: { name: string | null; date: string }) =>
    g.name || new Date(g.date).toLocaleDateString("pt-BR");

  const chip = (active: boolean) =>
    `shrink-0 min-h-11 px-3.5 rounded-full border text-sm font-medium transition-colors active:scale-[0.97] ${
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "bg-card text-foreground border-border hover:bg-accent"
    }`;

  const close = (value: boolean) => { if (!mutation.isPending) onOpenChange(value); };
  const missing = !description.trim() ? "Informe a descrição"
    : amount <= 0 ? "Informe o valor"
    : !paidByPlayerId ? "Escolha quem pagou"
    : selectedPlayers.length === 0 ? "Escolha quem divide"
    : !splitValidation.valid ? "Ajuste a divisão" : "";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={close}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          style={viewportHeight ? { height: viewportHeight } : undefined}
          className="fixed inset-x-0 top-0 z-50 flex h-[100dvh] flex-col bg-background sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[90vh] sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border sm:border-border sm:shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-border px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
            <DialogPrimitive.Title className="text-lg font-semibold">
              {expense ? "Editar despesa" : "Nova despesa"}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Fechar" disabled={mutation.isPending}>
                <X className="h-5 w-5" />
              </Button>
            </DialogPrimitive.Close>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-7">
            {expense && <p className="text-sm text-muted-foreground">Corrija o valor da despesa, quem participa e a parte de cada pessoa. Os pagamentos já realizados serão preservados.</p>}
            <Section n={1} title="O que foi e quanto custou">
              <Input
                className="h-12 text-base"
                aria-label="Descrição da despesa"
                placeholder="Ex.: Pizza e bebidas"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onFocus={(e) => e.currentTarget.scrollIntoView({ block: "center", behavior: "smooth" })}
              />
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">R$</span>
                <Input
                  type="text"
                  aria-label="Valor total da despesa"
                  inputMode="decimal"
                  placeholder="0,00"
                  className="h-14 pl-12 text-2xl font-semibold tabular-nums"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  onFocus={(e) => e.currentTarget.scrollIntoView({ block: "center", behavior: "smooth" })}
                />
              </div>
            </Section>

            <Section n={2} title="Jogo (opcional)">
              <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
                {[{ id: null as string | null, label: "Sem jogo" }, ...recentGames.map((g) => ({ id: g.id as string | null, label: formatGame(g) }))].map((g) => (
                  <button
                    key={g.id ?? "none"}
                    type="button"
                    className={chip(gameId === g.id)}
                    onClick={() => {
                      if (gameId === g.id) return;
                      setGameId(g.id); setSelectedPlayers([]); setPaidByPlayerId(""); setCustomAmounts({});
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              {gameId && <p className="text-xs text-muted-foreground">Mostrando apenas jogadores desse jogo.</p>}
            </Section>

            <Section n={3} title="Quem pagou">
              <div className="flex flex-wrap gap-2">
                {payerOptions.map((p) => (
                  <button key={p.id} type="button" className={chip(paidByPlayerId === p.id)} onClick={() => setPaidByPlayerId(p.id)}>
                    {p.name}
                  </button>
                ))}
              </div>
            </Section>

            <Section
              n={4}
              title={`Quem divide${selectedPlayers.length ? ` (${selectedPlayers.length})` : ""}`}
              right={
                <Button
                  variant="ghost" size="sm" className="h-9 text-xs"
                  onClick={() => selectedPlayers.length === availablePlayers.length ? setSelectedPlayers([]) : selectAll()}
                >
                  {selectedPlayers.length === availablePlayers.length && availablePlayers.length > 0 ? "Limpar" : "Todos"}
                </Button>
              }
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {availablePlayers.map((p) => {
                  const on = selectedPlayers.includes(p.id);
                  return (
                    <button key={p.id} type="button" aria-pressed={on} className={`${chip(on)} flex w-full items-center justify-between gap-2 rounded-lg text-left`} onClick={() => togglePlayer(p.id)}>
                      {p.name}
                      {on && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </Section>

            {selectedPlayers.length > 0 && amount > 0 && (
              <Section n={5} title="Como dividir">
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-muted p-1">
                  {([
                    ["equal", "Igual", Equal],
                    ["percentage", "%", Percent],
                    ["parts", "Partes", LayoutGrid],
                    ["direct", "R$", DollarSign],
                  ] as const).map(([v, label, Icon]) => (
                    <button
                      key={v}
                      type="button"
                      aria-label={v === "equal" ? "Divisão igual" : v === "percentage" ? "Divisão por porcentagem" : v === "parts" ? "Divisão por partes" : "Valores por participante"}
                      aria-pressed={splitMode === v}
                      onClick={() => { if (v !== splitMode) { setSplitMode(v); setCustomAmounts({}); setTotalParts(""); } }}
                      className={`flex min-h-11 items-center justify-center gap-1 rounded-lg text-sm font-medium transition-colors ${
                        splitMode === v ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl border border-border bg-card p-3">{renderSplitInputs()}</div>
                <p className="text-sm font-medium" aria-live="polite">Distribuído: R$ {customTotal.toFixed(2)} de R$ {amount.toFixed(2)}</p>
                {!expenseSplitsMatch(amount, splits) && <p className="text-sm text-destructive">A soma das partes deve ser exatamente igual ao valor da despesa, sem valores negativos.</p>}
              </Section>
            )}
          </div>

          <footer className="border-t border-border bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-2">
            <p role={mutation.error ? "alert" : undefined} className={`min-h-5 text-center text-xs ${mutation.error ? "text-destructive" : "text-muted-foreground"}`}>
              {mutation.error ? mutation.error.message : missing}
            </p>
            <Button className="h-12 w-full text-base" disabled={!isValid || mutation.isPending} onClick={handleSubmit}>
              {mutation.isPending ? "Salvando..." : expense ? "Salvar alterações" : `Criar despesa${amount > 0 ? ` · R$ ${amount.toFixed(2)}` : ""}`}
            </Button>
          </footer>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
