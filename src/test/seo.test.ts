import { describe, expect, it } from "vitest";
import { resolveSeo, SITE_URL } from "@/lib/seo";

describe("resolveSeo", () => {
  it("uses the www canonical host (apex 308-redirects to www)", () => {
    expect(SITE_URL).toBe("https://www.celawllp.com");
    expect(resolveSeo("/").canonical).toBe("https://www.celawllp.com/");
    expect(resolveSeo("/about").canonical).toBe("https://www.celawllp.com/about");
  });

  it("gives every public route its own title and description", () => {
    const paths = ["/", "/about", "/practice-areas", "/attorneys", "/blog", "/contact"];
    const titles = paths.map((p) => resolveSeo(p).title);
    expect(new Set(titles).size).toBe(paths.length);
    for (const p of paths) {
      expect(resolveSeo(p).description.length).toBeGreaterThan(50);
      expect(resolveSeo(p).noindex).toBeFalsy();
    }
  });

  it("names real attorney profiles and noindexes the placeholder", () => {
    expect(resolveSeo("/attorneys/ezra-nyariki").title).toContain("Ezra Nyariki");
    expect(resolveSeo("/attorneys/cynthia-wambua").noindex).toBeFalsy();
    expect(resolveSeo("/attorneys/associate-1").noindex).toBe(true);
  });

  it("noindexes staff-portal hand-offs and unknown (404) paths", () => {
    for (const p of ["/staff/login", "/dashboard", "/reset-password", "/no-such-page", "/attorneys/ghost"]) {
      expect(resolveSeo(p).noindex).toBe(true);
    }
  });

  it("normalises trailing slashes", () => {
    expect(resolveSeo("/about/").canonical).toBe("https://www.celawllp.com/about");
  });
});
