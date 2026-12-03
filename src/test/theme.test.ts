import { describe, expect, it } from "vitest";

import { resolveTheme } from "@/lib/theme";

describe("light and dark mode", () => {
  it("defaults to the visitor's system setting", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
  });

  it("remembers the visitor's choice over the system setting", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});
