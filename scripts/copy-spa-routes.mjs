import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:";
const REFERRER = "strict-origin-when-cross-origin";

function assertSecurityMeta(html, label) {
  const csp = `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`;
  const referrer = `<meta name="referrer" content="${REFERRER}" />`;
  if (!html.includes(csp)) {
    throw new Error(`${label} is missing the Content-Security-Policy meta tag`);
  }
  if (!html.includes(referrer)) {
    throw new Error(`${label} is missing the referrer policy meta tag`);
  }
  if (html.includes("unsafe-eval")) {
    throw new Error(`${label} CSP allows unsafe-eval`);
  }
}

const distDir = join(process.cwd(), "dist");
const indexPath = join(distDir, "index.html");
const serverEntry = join(process.cwd(), ".ssr", "entry-server.js");

const prerenderRoutes = [
  {
    url: "/",
    outPath: indexPath,
    mustInclude: [
      "not in the accident book.",
      "Most sites are live within 2-4 weeks",
      "its own cameras and its own network",
      "In partnership with",
    ],
  },
  {
    url: "/node",
    outPath: join(distDir, "node", "index.html"),
    mustInclude: [
      "not in the accident book.",
      "Most sites are live within 2-4 weeks",
      "its own cameras and its own network",
      "In partnership with",
    ],
  },
  {
    url: "/privacy",
    outPath: join(distDir, "privacy", "index.html"),
    mustInclude: [
      "This notice is for the website at nodehub.uk",
      "Enquiry emails are kept for up to 24 months after our last contact, then deleted, unless they become part of a customer relationship.",
      "hosted on GitHub Pages (GitHub, Inc.), which processes standard server data such as IP addresses when pages are served",
      "GitHub, Inc. is in the United States, so that data is transferred to the US.",
      "Privacy questions and data rights requests go to Tom Noble",
      "to join node Mission Zero may receive occasional node Mission Zero updates and can ask to be removed at any time.",
    ],
  },
  {
    url: "/terms",
    outPath: join(distDir, "terms", "index.html"),
    mustInclude: ["Privacy, GDPR &amp; Terms", "Terms of Use"],
  },
  {
    url: "/gdpr",
    outPath: join(distDir, "gdpr", "index.html"),
    mustInclude: ["Privacy, GDPR &amp; Terms", "GDPR Compliance Statement"],
  },
  {
    url: "/missionzero",
    outPath: join(distDir, "missionzero", "index.html"),
    mustInclude: [
      "node Mission Zero",
      "every workplace in the world",
      "This technology should keep people safe.",
      "93% accuracy",
    ],
  },
  {
    url: "/product",
    outPath: join(distDir, "product", "index.html"),
    mustInclude: ["A standalone, self-contained system.", "its own cameras and its own network"],
  },
  {
    url: "/about",
    outPath: join(distDir, "about", "index.html"),
    mustInclude: ["Praxis GB builds computer vision that works.", "Tom Noble"],
  },
  {
    url: "/resources",
    outPath: join(distDir, "resources", "index.html"),
    mustInclude: ["Warehouse safety guides", "Warehouse near-miss detection software UK"],
  },
  {
    url: "/contact",
    outPath: join(distDir, "contact", "index.html"),
    mustInclude: ["Get in touch", "hello@praxisgb.com"],
  },
  {
    url: "/careers",
    outPath: join(distDir, "careers", "index.html"),
    mustInclude: ["Join Praxis GB.", "No open positions right now"],
  },
  {
    url: "/how-it-works",
    outPath: join(distDir, "how-it-works", "index.html"),
    mustInclude: ["How node works on a UK warehouse site", "its own cameras and its own network"],
  },
  {
    url: "/warehouse-near-miss-detection",
    outPath: join(distDir, "warehouse-near-miss-detection", "index.html"),
    mustInclude: [
      "Warehouse near-miss detection software for UK sites",
      "standalone, self-contained system",
    ],
  },
  {
    url: "/forklift-pedestrian-proximity-monitoring",
    outPath: join(distDir, "forklift-pedestrian-proximity-monitoring", "index.html"),
    mustInclude: [
      "Forklift and pedestrian proximity monitoring for warehouses",
      "2.5m+",
    ],
  },
  {
    url: "/hi-vis-ppe-walkway-compliance",
    outPath: join(distDir, "hi-vis-ppe-walkway-compliance", "index.html"),
    mustInclude: [
      "Automated hi-vis PPE and walkway compliance",
      "missing hi-vis vests",
    ],
  },
  {
    url: "/warehouse-safety-indicators",
    outPath: join(distDir, "warehouse-safety-indicators", "index.html"),
    mustInclude: [
      "Leading vs lagging warehouse safety indicators",
      "RIDDOR reportables",
    ],
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function upsertMeta(html, attr, key, content) {
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*\\/?>`);
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function applyDocument(shell, appHtml, seo) {
  let html = shell.replace(/<html lang="[^"]*">/, '<html lang="en-GB">');
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`);

  const metas = [
    ["name", "description", seo.description],
    ["property", "og:title", seo.title],
    ["property", "og:description", seo.description],
    ["property", "og:type", "website"],
    ["property", "og:site_name", "node by Praxis GB"],
    ["property", "og:locale", "en_GB"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", seo.title],
    ["name", "twitter:description", seo.description],
  ];

  if (seo.canonical) {
    metas.push(["property", "og:url", seo.canonical]);
  }
  if (seo.image) {
    metas.push(["property", "og:image", seo.image]);
    metas.push(["name", "twitter:image", seo.image]);
    if (seo.imageWidth && seo.imageHeight) {
      metas.push(["property", "og:image:width", String(seo.imageWidth)]);
      metas.push(["property", "og:image:height", String(seo.imageHeight)]);
    }
    if (seo.imageAlt) {
      metas.push(["property", "og:image:alt", seo.imageAlt]);
      metas.push(["name", "twitter:image:alt", seo.imageAlt]);
    }
  }

  for (const [attr, key, content] of metas) {
    html = upsertMeta(html, attr, key, content);
  }

  if (seo.canonical) {
    const canonical = `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`;
    if (html.includes('rel="canonical"')) {
      html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, canonical);
    } else {
      html = html.replace("</head>", `    ${canonical}\n  </head>`);
    }
  } else {
    html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, "");
  }

  if (seo.jsonLd) {
    const json = JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c");
    const script = `<script type="application/ld+json" id="route-jsonld">${json}</script>`;
    if (html.includes('id="route-jsonld"')) {
      html = html.replace(/<script type="application\/ld\+json" id="route-jsonld">[\s\S]*?<\/script>/, script);
    } else {
      html = html.replace("</head>", `    ${script}\n  </head>`);
    }
  }

  const root = '<div id="root"></div>';
  if (!html.includes(root)) {
    throw new Error("Built index.html is missing an empty #root placeholder");
  }
  html = html.replace(root, `<div id="root">${appHtml}</div>`);
  return html;
}

const shell = readFileSync(indexPath, "utf8");
assertSecurityMeta(shell, "Built index.html");

const { render } = await import(pathToFileURL(serverEntry).href);

for (const route of prerenderRoutes) {
  const { html: appHtml, seo } = render(route.url);
  const page = applyDocument(shell, appHtml, seo);
  for (const snippet of route.mustInclude) {
    if (!page.includes(snippet)) {
      throw new Error(`Prerender of ${route.url} is missing expected text: ${snippet}`);
    }
  }
  if (!page.includes(`<title>${escapeHtml(seo.title)}</title>`)) {
    throw new Error(`Prerender of ${route.url} has the wrong title`);
  }
  if (seo.canonical && !page.includes(`href="${seo.canonical}"`)) {
    throw new Error(`Prerender of ${route.url} is missing its canonical URL`);
  }
  if (seo.jsonLd && !page.includes('id="route-jsonld"')) {
    throw new Error(`Prerender of ${route.url} is missing JSON-LD`);
  }
  assertSecurityMeta(page, `Prerender of ${route.url}`);
  mkdirSync(join(route.outPath, ".."), { recursive: true });
  writeFileSync(route.outPath, page, "utf8");
  console.log(`Prerendered ${route.url} -> ${route.outPath}`);
}
