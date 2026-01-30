export type RuneNumberResult =
  | { ok: true; number: number }
  | { ok: false; error: string };

const MIN = 1;
const MAX = 9999;

export function validateRuneNumber(value: string): RuneNumberResult {
  const trimmed = value.trim();
  if (trimmed === "") {
    return { ok: false, error: "" };
  }
  const parsed = parseInt(trimmed, 10);
  if (Number.isNaN(parsed)) {
    return { ok: false, error: "Incorect number." };
  }
  if (parsed < MIN) {
    return { ok: false, error: "The number cannot be less than 1." };
  }
  if (parsed > MAX) {
    return { ok: false, error: "The number cannot be greater than 9999." };
  }
  return { ok: true, number: parsed };
}

/** Zwraca liczbę do rysowania run (0 gdy wartość nieprawidłowa lub pusta). */
export function getRuneNumber(value: string): number {
  const result = validateRuneNumber(value);
  return result.ok ? result.number : 0;
}
