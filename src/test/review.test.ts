import { describe, expect, it } from "vitest";

import { reviewLink } from "@/lib/review";

describe("Google review button destination", () => {
  it("does not navigate anywhere until a real address is supplied", () => {
    expect(reviewLink("")).toBeNull();
    expect(reviewLink("   ")).toBeNull();
    expect(reviewLink("#")).toBeNull();
    expect(reviewLink("coming soon")).toBeNull();
    expect(reviewLink("http://example.com/review")).toBeNull();
  });

  it("links to the supplied https address", () => {
    expect(reviewLink(" https://g.page/r/abc/review ")).toBe("https://g.page/r/abc/review");
  });
});
