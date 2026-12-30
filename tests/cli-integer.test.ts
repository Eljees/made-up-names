import { describe, expect, test } from "vitest";
import { parseCliInteger } from "../tools/cli-integer.js";

describe("parseCliInteger", () => {
  test.each([
    "",
    "   ",
    "+",
    "1.5",
    "1e3",
    "10junk",
    "42junk",
    "0x10",
    "NaN",
    "Infinity",
    "9007199254740992",
    "-9007199254740992",
  ])("rejects malformed or unsafe arguments: %j", (value) => {
    expect(() => parseCliInteger(value, "count")).toThrow(/count/);
    expect(() => parseCliInteger(value, "seed")).toThrow(/seed/);
  });

  test("accepts only positive counts", () => {
    expect(() => parseCliInteger("0", "count")).toThrow(/positive/);
    expect(() => parseCliInteger("-1", "count")).toThrow(/positive/);
    expect(parseCliInteger("1", "count")).toBe(1);
    expect(parseCliInteger(" +0010 ", "count")).toBe(10);
    expect(parseCliInteger("9007199254740991", "count")).toBe(
      Number.MAX_SAFE_INTEGER,
    );
  });

  test("accepts signed seeds without losing precision", () => {
    expect(parseCliInteger("0", "seed")).toBe(0);
    expect(parseCliInteger(" +42 ", "seed")).toBe(42);
    expect(parseCliInteger("-9007199254740991", "seed")).toBe(
      Number.MIN_SAFE_INTEGER,
    );
  });
});
