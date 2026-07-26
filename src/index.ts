/** Invokes `effect` and returns the exact original value. */
export function tap<TValue>(
  value: TValue,
  effect: (value: TValue) => void,
): TValue {
  effect(value);
  return value;
}
