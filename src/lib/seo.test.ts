import { describe, expect, it } from "vitest";
import { shopSearchDescription } from "@/lib/seo";

describe("shop search description", () => {
  it("states the bottle price, the 12-bottle pack, delivery, and the WhatsApp line", () => {
    const description = shopSearchDescription();
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description).toContain("GH₵20");
    expect(description).toContain("A pack contains 12 bottles");
    expect(description).toContain("GH₵15");
    expect(description).toContain("50 bottles");
    expect(description).toContain("GH₵0.00");
    expect(description).toContain("WhatsApp 024 364 6400");
    expect(description).not.toContain("026 561 7666");
    expect(description).not.toContain("311 1607");
    expect(description).not.toContain("safeseat@gmail.com");
  });
});
