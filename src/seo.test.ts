import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getRouteSeo, indexableCanonicals } from "./seo";

const publicPaths = [
  "/",
  "/node",
  "/privacy",
  "/privacy/",
  "/missionzero",
  "/product",
  "/about",
  "/resources",
  "/contact",
  "/careers",
  "/how-it-works",
  "/warehouse-near-miss-detection",
  "/forklift-pedestrian-proximity-monitoring",
  "/hi-vis-ppe-walkway-compliance",
  "/warehouse-safety-indicators",
];

describe("route SEO", () => {
  it("gives every public page a unique title, description and canonical", () => {
    const seenTitles = new Set<string>();
    const seenCanonicals = new Set<string>();

    for (const path of publicPaths) {
      const seo = getRouteSeo(path);
      expect(seo.title.length).toBeGreaterThan(10);
      expect(seo.description.length).toBeGreaterThan(40);
      expect(seo.canonical).toBeTruthy();
      expect(seo.jsonLd).toBeTruthy();
      if (path !== "/node" && path !== "/privacy/") {
        expect(seenTitles.has(seo.title)).toBe(false);
        seenTitles.add(seo.title);
      }
      if (seo.canonical && path !== "/node") {
        seenCanonicals.add(seo.canonical);
      }
    }

    expect(getRouteSeo("/node")).toEqual(getRouteSeo("/"));
    expect(seenCanonicals.size).toBe(indexableCanonicals.length);
  });

  it("includes Organization, SoftwareApplication and FAQPage on the homepage", () => {
    const json = JSON.stringify(getRouteSeo("/").jsonLd);
    expect(json).toContain('"Organization"');
    expect(json).toContain('"SoftwareApplication"');
    expect(json).toContain('"FAQPage"');
    expect(json).toContain("Praxis GB");
  });

  it("keeps the Google Search Console verification file at the site root", () => {
    const verification = readFileSync(
      resolve(process.cwd(), "public/google1865b4e8cfcd872f.html"),
    );
    expect(verification.equals(Buffer.from("google-site-verification: google1865b4e8cfcd872f.html"))).toBe(
      true,
    );
  });

  it("lists every indexable canonical in sitemap.xml", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    for (const canonical of indexableCanonicals) {
      expect(sitemap).toContain(`<loc>${canonical}</loc>`);
    }
    expect(sitemap).not.toContain("/node</loc>");
    expect(sitemap).not.toContain("/terms");
    expect(sitemap).not.toContain("/gdpr");
  });

  it("canonicals terms and GDPR to the privacy notice", () => {
    expect(getRouteSeo("/terms").canonical).toBe("https://nodehub.uk/privacy/");
    expect(getRouteSeo("/gdpr").canonical).toBe("https://nodehub.uk/privacy/");
    expect(getRouteSeo("/terms").title).not.toBe(getRouteSeo("/privacy").title);
  });
});
