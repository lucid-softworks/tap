import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { tap } from "../src/index.js";

describe("tap", () => {
  it("runs an effect and returns the same value", () => {
    const value = {};
    const effect = vi.fn<(value: object) => void>();
    expect(tap(value, effect)).toBe(value);
    expect(effect).toHaveBeenCalledWith(value);
  });

  it("preserves literal types", () => {
    expectTypeOf(tap("ready" as const, () => {})).toEqualTypeOf<"ready">();
  });

  it("propagates effect failures", () => {
    const reason = new Error("failed");
    expect(() =>
      tap(1, () => {
        throw reason;
      }),
    ).toThrow(reason);
  });
});
