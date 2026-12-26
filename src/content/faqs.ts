export const homepageFaqs = [
  {
    question: "How quickly can node be installed on new sites?",
    answer: "Most sites are live within 2-4 weeks from contract signature, including pilot tuning.",
  },
  {
    question: "Does node use site cameras or site CCTV?",
    answer:
      "No. node is a standalone, self-contained system. It uses its own cameras and its own network, and it is not connected to your IT network or CCTV.",
  },
  {
    question: "What data residency guarantees do you provide?",
    answer:
      "All video processing is on-prem. Metadata and incident logs are retained in your specified region (UK/EU/US) and we provide a DPA with SCCs.",
  },
  {
    question: "Does node connect to our IT network or CCTV?",
    answer:
      "No. node runs off your systems, on its own network. It is not connected to your IT network or CCTV, and no cloud is required.",
  },
] as const;

export const nearMissGuideFaqs = [
  {
    question: "What is warehouse near-miss detection software?",
    answer:
      "It is a system that records safety events before they become injuries. node flags pedestrian and MHE proximity conflicts, missing hi-vis vests and walkway deviations as they happen, then stores a short annotated clip for review.",
  },
  {
    question: "Does node need our warehouse CCTV or IT network?",
    answer:
      "No. node is a standalone, self-contained system. It uses its own cameras and its own network, and it is not connected to site IT or CCTV. No cloud is required.",
  },
  {
    question: "How long does a UK warehouse install take?",
    answer: "Most sites are live within 2-4 weeks from contract signature, including pilot tuning.",
  },
] as const;

export const proximityGuideFaqs = [
  {
    question: "How does node monitor forklift and pedestrian proximity?",
    answer:
      "node estimates how close people are to moving MHE and alerts when a person comes within the set distance. The homepage describes this as 2.5m+. Processing runs on site in under 100ms.",
  },
  {
    question: "Do we need to upgrade forklifts or connect to vehicle systems?",
    answer:
      "No. node uses its own cameras and its own network. It is not connected to your IT network or CCTV, and it does not require forklift upgrades.",
  },
  {
    question: "Who receives a proximity alert?",
    answer:
      "Alerts are sent to supervisors on site while the risk is live. Each event is saved as a short clip with time and event type.",
  },
] as const;

export const complianceGuideFaqs = [
  {
    question: "What PPE and walkway events does node detect?",
    answer:
      "node detects missing hi-vis vests and walkway deviations. It also flags pedestrian and MHE proximity conflicts. It checks PPE and walkways on every shift.",
  },
  {
    question: "Does automated monitoring replace a safe system of work?",
    answer:
      "No. Every event is logged with a clip and timestamp for audits and investigations. It supports your safe systems of work. It does not replace them.",
  },
  {
    question: "Where is the video processed?",
    answer:
      "Processing stays on site, with no cloud required. node uses its own cameras and its own network, and it is not connected to your IT network or CCTV.",
  },
] as const;

export const indicatorsGuideFaqs = [
  {
    question: "What is the difference between leading and lagging warehouse safety indicators?",
    answer:
      "Lagging indicators record harm after it has happened, such as RIDDOR reportables, lost-time injuries and first-aid cases. Leading indicators record the near misses and unsafe conditions that come before those events.",
  },
  {
    question: "How does node help SHEQ teams use leading indicators?",
    answer:
      "node records near misses as they happen and provides a site-wide safety score, short annotated clips and trend data by shift and area, for daily huddles, shift handovers and SHEQ reviews.",
  },
  {
    question: "Does node replace RIDDOR reporting?",
    answer:
      "No. RIDDOR remains the legal record of specified injuries, diseases and dangerous occurrences. node adds the near-miss record that usually sits before those lagging numbers.",
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export function faqPageJsonLd(faqs: readonly FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
