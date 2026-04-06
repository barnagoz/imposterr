import { describe, expect, it } from "vitest";
import { normalizeWords } from "@/lib/words";

describe("normalizeWords", () => {
  it("splits line-by-line and comma-separated values", () => {
    const normalized = normalizeWords("apple, banana\ncarrot\npear, kiwi");
    expect(normalized).toEqual(["apple", "banana", "carrot", "pear", "kiwi"]);
  });

  it("trims whitespace, ignores empties, and removes duplicates case-insensitively", () => {
    const normalized = normalizeWords("  Coffee  \ncoffee\n\n  tea, Tea ,  ");
    expect(normalized).toEqual(["Coffee", "tea"]);
  });
});

