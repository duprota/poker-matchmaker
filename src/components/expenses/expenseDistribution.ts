export type SplitMode = "equal" | "percentage" | "parts" | "direct";

export function parseExpenseNumber(value: string): number {
  const normalized = value.trim().replace(",", ".");
  if (!normalized) return 0;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : NaN;
}

export function calculateExpenseSplits(mode: SplitMode, total: number, players: string[], values: Record<string, string>, totalParts: number) {
  if (!players.length) return [];
  if (mode === "direct") return players.map(player_id => ({ player_id, amount: parseExpenseNumber(values[player_id] ?? "") }));
  const weights = players.map(id => mode === "equal" ? 1 : parseExpenseNumber(values[id] ?? ""));
  const divisor = mode === "equal" ? players.length : mode === "percentage" ? 100 : totalParts;
  if (divisor <= 0 || !Number.isFinite(total) || weights.some(w => !Number.isFinite(w) || w < 0)) {
    return players.map(player_id => ({ player_id, amount: NaN }));
  }
  const raw = weights.map(w => Math.round(total * 100) * w / divisor);
  const cents = raw.map(Math.floor);
  // Allocate leftover cents only when the entered distribution covers the total.
  if (Math.abs(weights.reduce((a, b) => a + b, 0) - divisor) < 0.000001) {
    const order = raw.map((n, i) => ({ i, remainder: n - cents[i] })).sort((a, b) => b.remainder - a.remainder);
    const remaining = Math.round(total * 100) - cents.reduce((a, b) => a + b, 0);
    for (let i = 0; i < remaining; i++) cents[order[i % order.length].i]++;
  }
  return players.map((player_id, i) => ({ player_id, amount: cents[i] / 100 }));
}

export function expenseSplitsMatch(total: number, splits: { amount: number }[]) {
  return Number.isFinite(total) && total > 0 && Math.abs(total * 100 - Math.round(total * 100)) < 0.000001 && splits.length > 0 &&
    splits.every(s => Number.isFinite(s.amount) && s.amount >= 0 && Math.abs(s.amount * 100 - Math.round(s.amount * 100)) < 0.000001) &&
    Math.round(total * 100) === splits.reduce((sum, s) => sum + Math.round(s.amount * 100), 0);
}