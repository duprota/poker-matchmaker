import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { calculateExpenseSplits, expenseSplitsMatch, parseExpenseNumber } from "./expenseDistribution";

describe("expense corrections", () => {
  test("accepts corrected monetary values with a decimal comma", () => {
    assert.equal(parseExpenseNumber("240,50"), 240.5);
    assert.ok(Number.isNaN(parseExpenseNumber("Infinity")));
  });
  test("updates equal distribution when the value or participants change", () => {
    assert.deepEqual(calculateExpenseSplits("equal", 120, ["a", "b"], {}, 0).map(s => s.amount), [60, 60]);
    assert.deepEqual(calculateExpenseSplits("equal", 150, ["a", "b", "c"], {}, 0).map(s => s.amount), [50, 50, 50]);
  });
  test("distributes rounding cents without changing the total", () => {
    for (const mode of ["equal", "percentage", "parts"] as const) {
      const splits = calculateExpenseSplits(mode, 100, ["a", "b", "c"], mode === "percentage" ? { a: "33", b: "33", c: "34" } : { a: "1", b: "1", c: "1" }, 3);
      assert.equal(expenseSplitsMatch(100, splits), true);
    }
  });
  test("allows custom shares but rejects negative or mismatched shares", () => {
    assert.equal(expenseSplitsMatch(189, calculateExpenseSplits("direct", 189, ["a", "b"], { a: "126", b: "63" }, 0)), true);
    assert.equal(expenseSplitsMatch(189, [{ amount: 126 }, { amount: 62.99 }]), false);
    assert.equal(expenseSplitsMatch(100, [{ amount: -10 }, { amount: 110 }]), false);
    assert.equal(expenseSplitsMatch(100.001, [{ amount: 100 }]), false);
  });
});