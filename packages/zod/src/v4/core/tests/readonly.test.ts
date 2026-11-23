import { expect, test } from "vitest";
import * as z from "zod/v4";

test("readonly does not freeze input when the inner schema fails", () => {
  const input = { x: 1 };
  const result = z.string().readonly().safeParse(input);
  expect(result.success).toBe(false);
  expect(Object.isFrozen(input)).toBe(false);
});

test("readonly returns an error for typed arrays instead of throwing", () => {
  const result = z.array(z.number()).readonly().safeParse(new Uint8Array(1));
  expect(result.success).toBe(false);
});
