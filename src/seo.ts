import {
  complianceGuideFaqs,
  faqPageJsonLd,
  homepageFaqs,
  indicatorsGuideFaqs,
  nearMissGuideFaqs,
  proximityGuideFaqs,
} from "./content/faqs";

export const SITE_ORIGIN = "https://nodehub.uk";

export type RouteSeo = {
  title: string;
  description: string;
  canonical: string | null;
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  imageAlt: string | null;
  jsonLd: Record<string, unknown> | null;
};

export type HeadMeta = {
  attr: "name" | "property";
  key: string;
  content: string;
};

const DEFAULT_IMAGE = `${SITE_ORIGIN}/images/hero-node.jpg`;
const DEFAULT_IMAGE_WIDTH = 1920;
const DEFAULT_IMAGE_HEIGHT = 1280;
const DEFAULT_IMAGE_ALT = "Warehouse floor monitored by node computer vision";

const productDescription =
  "node is a standalone, self-contained system. It uses its own cameras and its own network to flag MHE and pedestrian conflicts, PPE gaps and walkway breaches, processed on site, with clips and a site safety score for SHEQ teams. It is not connected to your IT network or CCTV.";

const organization = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "Praxis GB",
  legalName: "PRAXISGB LIMITED",
  url: `${SITE_ORIGIN}/`,
  email: "hello@praxisgb.com",
  telephone: "+44 7542 315784",
  logo: `${SITE_ORIGIN}/node-logo.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manchester",
    addressRegion: "England",
    addressCountry: "GB",
  },
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  url: `${SITE_ORIGIN}/`,
  name: "node by Praxis GB",
  inLanguage: "en-GB",
  publisher: { "@id": `${SITE_ORIGIN}/#organization` },
};

const softwareApplication = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_ORIGIN}/#software`,
  name: "node",
  url: `${SITE_ORIGIN}/`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "On-premises edge hardware",
  description: productDescription,
  image: DEFAULT_IMAGE,
  provider: { "@id": `${SITE_ORIGIN}/#organization` },
  publisher: { "@id": `${SITE_ORIGIN}/#organization` },
};

function graphJsonLd(nodes: Record<string, unknown>[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, ...nodes],
  };
}

function pageSeo(options: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  imageAlt?: string | null;
  jsonLd?: Record<string, unknown> | null;
}): RouteSeo {
  const canonical = options.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${options.path}`;
  return {
    title: options.title,
    description: options.description,
    canonical,
    image: options.image === undefined ? DEFAULT_IMAGE : options.image,
    imageWidth: options.imageWidth === undefined ? DEFAULT_IMAGE_WIDTH : options.imageWidth,
    imageHeight: options.imageHeight === undefined ? DEFAULT_IMAGE_HEIGHT : options.imageHeight,
    imageAlt: options.imageAlt === undefined ? DEFAULT_IMAGE_ALT : options.imageAlt,
    jsonLd: options.jsonLd ?? null,
  };
}

function webPageNode(name: string, path: string, description: string) {
  const url = path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name,
    url,
    description,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    about: { "@id": `${SITE_ORIGIN}/#software` },
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  };
}

const product: RouteSeo = pageSeo({
  title: "node, near-miss detection for UK warehouses, by Praxis GB",
  description: productDescription,
  path: "/",
  jsonLd: graphJsonLd([
    softwareApplication,
    webPageNode("node, near-miss detection for UK warehouses", "/", productDescription),
    faqPageJsonLd(homepageFaqs),
  ]),
});

const privacyDescription =
  "How Praxis GB handles personal information on the nodehub.uk website, including contact enquiries, hosting logs, and your rights under UK GDPR.";

const privacy: RouteSeo = pageSeo({
  title: "Privacy notice | Praxis GB",
  description: privacyDescription,
  path: "/privacy/",
  image: null,
  imageWidth: null,
  imageHeight: null,
  imageAlt: null,
  jsonLd: graphJsonLd([
    {
      "@type": "WebPage",
      name: "Privacy notice",
      url: `${SITE_ORIGIN}/privacy/`,
      description: privacyDescription,
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    },
  ]),
});

const terms: RouteSeo = {
  ...privacy,
  title: "Terms of use | Praxis GB",
  description:
    "Terms of use for the nodehub.uk website published by Praxis GB, including permitted use, intellectual property, and governing law in England and Wales.",
};

const gdpr: RouteSeo = {
  ...privacy,
  title: "GDPR compliance | Praxis GB",
  description:
    "GDPR compliance statement for the nodehub.uk website. Praxis GB is the data controller for personal data collected through this site.",
};

const missionZeroDescription =
  "It's our mission to make every workplace in the world accident-free. node Mission Zero.";

const missionZero: RouteSeo = pageSeo({
  title: "node Mission Zero | node by Praxis GB",
  description: missionZeroDescription,
  path: "/missionzero",
  image: `${SITE_ORIGIN}/mission-zero-og.png`,
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "MISSION: ZERO",
  jsonLd: graphJsonLd([
    {
      "@type": "WebPage",
      name: "node Mission Zero",
      url: `${SITE_ORIGIN}/missionzero`,
      description: missionZeroDescription,
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    },
  ]),
});

const productPageDescription =
  "node is a standalone warehouse safety system with its own cameras and network. It flags MHE and pedestrian conflicts, missing hi-vis and walkway breaches on site, with no cloud required.";

const aboutDescription =
  "Praxis GB is a Greater Manchester company that designs, deploys and manages edge AI systems. node is its standalone warehouse safety product for UK sites.";

const resourcesDescription =
  "Guides for UK warehouse operations, CI and SHEQ teams on near-miss detection, forklift and pedestrian proximity, hi-vis and walkway checks, and leading safety indicators.";

const contactDescription =
  "Contact Praxis GB in Manchester to discuss a node pilot on one area of your warehouse. Email hello@praxisgb.com or call +44 7542 315784.";

const careersDescription =
  "Careers at Praxis GB in Greater Manchester. The team builds edge AI products, including node for warehouse and logistics safety.";

const howItWorksDescription =
  "How node works: own cameras, on-device edge AI in under 100ms, short clips, and a site-wide safety score. Standalone, with no cloud required and no connection to site IT or CCTV.";

const nearMissDescription =
  "Warehouse near-miss detection software for UK sites. node records pedestrian and MHE conflicts, missing hi-vis and walkway deviations on site, with clips and a safety score for SHEQ teams.";

const proximityDescription =
  "Forklift and pedestrian proximity monitoring for UK warehouses. node alerts when a person comes within the set distance of moving MHE, processed on site in under 100ms.";

const complianceDescription =
  "Automated hi-vis PPE and walkway compliance for UK warehouses. node checks missing hi-vis vests and walkway deviations on every shift and logs each event with a clip and timestamp.";

const indicatorsDescription =
  "Leading vs lagging warehouse safety indicators, including RIDDOR reportables. node records near misses, safety scores and trend data so SHEQ teams can act before harm is recorded.";

const routes: Record<string, RouteSeo> = {
  "/": product,
  "/node": product,
  "/privacy": privacy,
  "/terms": terms,
  "/gdpr": gdpr,
  "/missionzero": missionZero,
  "/product": pageSeo({
    title: "node warehouse safety system | Praxis GB",
    description: productPageDescription,
    path: "/product/",
    jsonLd: graphJsonLd([
      softwareApplication,
      webPageNode("node warehouse safety system", "/product/", productPageDescription),
    ]),
  }),
  "/about": pageSeo({
    title: "About Praxis GB | node warehouse safety",
    description: aboutDescription,
    path: "/about/",
    jsonLd: graphJsonLd([webPageNode("About Praxis GB", "/about/", aboutDescription)]),
  }),
  "/resources": pageSeo({
    title: "Warehouse safety guides for UK operations, CI and SHEQ | node",
    description: resourcesDescription,
    path: "/resources/",
    jsonLd: graphJsonLd([webPageNode("Warehouse safety guides", "/resources/", resourcesDescription)]),
  }),
  "/contact": pageSeo({
    title: "Contact Praxis GB | node warehouse safety demo",
    description: contactDescription,
    path: "/contact/",
    jsonLd: graphJsonLd([
      {
        "@type": "ContactPage",
        name: "Contact Praxis GB",
        url: `${SITE_ORIGIN}/contact/`,
        description: contactDescription,
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      },
    ]),
  }),
  "/careers": pageSeo({
    title: "Careers at Praxis GB | Greater Manchester",
    description: careersDescription,
    path: "/careers/",
    jsonLd: graphJsonLd([webPageNode("Careers at Praxis GB", "/careers/", careersDescription)]),
  }),
  "/how-it-works": pageSeo({
    title: "How node works | on-site warehouse near-miss detection",
    description: howItWorksDescription,
    path: "/how-it-works/",
    jsonLd: graphJsonLd([
      softwareApplication,
      webPageNode("How node works", "/how-it-works/", howItWorksDescription),
    ]),
  }),
  "/warehouse-near-miss-detection": pageSeo({
    title: "Warehouse near-miss detection software UK | node",
    description: nearMissDescription,
    path: "/warehouse-near-miss-detection/",
    jsonLd: graphJsonLd([
      webPageNode(
        "Warehouse near-miss detection software UK",
        "/warehouse-near-miss-detection/",
        nearMissDescription,
      ),
      faqPageJsonLd(nearMissGuideFaqs),
    ]),
  }),
  "/forklift-pedestrian-proximity-monitoring": pageSeo({
    title: "Forklift pedestrian proximity monitoring UK | node",
    description: proximityDescription,
    path: "/forklift-pedestrian-proximity-monitoring/",
    jsonLd: graphJsonLd([
      webPageNode(
        "Forklift and pedestrian proximity monitoring",
        "/forklift-pedestrian-proximity-monitoring/",
        proximityDescription,
      ),
      faqPageJsonLd(proximityGuideFaqs),
    ]),
  }),
  "/hi-vis-ppe-walkway-compliance": pageSeo({
    title: "Automated hi-vis PPE and walkway compliance UK | node",
    description: complianceDescription,
    path: "/hi-vis-ppe-walkway-compliance/",
    jsonLd: graphJsonLd([
      webPageNode(
        "Automated hi-vis PPE and walkway compliance",
        "/hi-vis-ppe-walkway-compliance/",
        complianceDescription,
      ),
      faqPageJsonLd(complianceGuideFaqs),
    ]),
  }),
  "/warehouse-safety-indicators": pageSeo({
    title: "Leading vs lagging warehouse safety indicators and RIDDOR | node",
    description: indicatorsDescription,
    path: "/warehouse-safety-indicators/",
    jsonLd: graphJsonLd([
      webPageNode(
        "Leading vs lagging warehouse safety indicators",
        "/warehouse-safety-indicators/",
        indicatorsDescription,
      ),
      faqPageJsonLd(indicatorsGuideFaqs),
    ]),
  }),
};

const notFound: RouteSeo = {
  title: "Page not found | node by Praxis GB",
  description: "This page is not on nodehub.uk. Return to the node homepage for warehouse near-miss detection.",
  canonical: null,
  image: null,
  imageWidth: null,
  imageHeight: null,
  imageAlt: null,
  jsonLd: null,
};

export const indexableCanonicals = [
  `${SITE_ORIGIN}/`,
  `${SITE_ORIGIN}/privacy/`,
  `${SITE_ORIGIN}/missionzero`,
  `${SITE_ORIGIN}/product/`,
  `${SITE_ORIGIN}/about/`,
  `${SITE_ORIGIN}/resources/`,
  `${SITE_ORIGIN}/contact/`,
  `${SITE_ORIGIN}/careers/`,
  `${SITE_ORIGIN}/how-it-works/`,
  `${SITE_ORIGIN}/warehouse-near-miss-detection/`,
  `${SITE_ORIGIN}/forklift-pedestrian-proximity-monitoring/`,
  `${SITE_ORIGIN}/hi-vis-ppe-walkway-compliance/`,
  `${SITE_ORIGIN}/warehouse-safety-indicators/`,
] as const;

export function normalisePath(pathname: string) {
  if (pathname.length > 1) return pathname.replace(/\/+$/, "");
  return pathname;
}

export function getRouteSeo(pathname: string): RouteSeo {
  const path = normalisePath(pathname);
  return routes[path] ?? notFound;
}

export function headMeta(seo: RouteSeo): HeadMeta[] {
  const metas: HeadMeta[] = [
    { attr: "name", key: "description", content: seo.description },
    { attr: "property", key: "og:title", content: seo.title },
    { attr: "property", key: "og:description", content: seo.description },
    { attr: "property", key: "og:type", content: "website" },
    { attr: "property", key: "og:site_name", content: "node by Praxis GB" },
    { attr: "property", key: "og:locale", content: "en_GB" },
    { attr: "name", key: "twitter:card", content: "summary_large_image" },
    { attr: "name", key: "twitter:title", content: seo.title },
    { attr: "name", key: "twitter:description", content: seo.description },
  ];

  if (seo.canonical) {
    metas.push({ attr: "property", key: "og:url", content: seo.canonical });
  }

  if (seo.image) {
    metas.push(
      { attr: "property", key: "og:image", content: seo.image },
      { attr: "name", key: "twitter:image", content: seo.image },
    );
    if (seo.imageWidth && seo.imageHeight) {
      metas.push(
        { attr: "property", key: "og:image:width", content: String(seo.imageWidth) },
        { attr: "property", key: "og:image:height", content: String(seo.imageHeight) },
      );
    }
    if (seo.imageAlt) {
      metas.push(
        { attr: "property", key: "og:image:alt", content: seo.imageAlt },
        { attr: "name", key: "twitter:image:alt", content: seo.imageAlt },
      );
    }
  }

  return metas;
}

const MANAGED_META = [
  ["name", "description"],
  ["property", "og:title"],
  ["property", "og:description"],
  ["property", "og:type"],
  ["property", "og:url"],
  ["property", "og:site_name"],
  ["property", "og:locale"],
  ["property", "og:image"],
  ["property", "og:image:width"],
  ["property", "og:image:height"],
  ["property", "og:image:alt"],
  ["name", "twitter:card"],
  ["name", "twitter:title"],
  ["name", "twitter:description"],
  ["name", "twitter:image"],
  ["name", "twitter:image:alt"],
] as const;

export const managedMetaKeys = MANAGED_META;
