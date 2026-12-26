import GuideLayout, { GuideSection } from "@/components/GuideLayout";
import { nearMissGuideFaqs } from "@/content/faqs";

export default function WarehouseNearMissDetection() {
  return (
    <GuideLayout
      eyebrow="UK warehouse safety"
      title="Warehouse near-miss detection software for UK sites"
      intro="node is standalone near-miss detection software for UK warehouses. It uses its own cameras and its own network to flag pedestrian and MHE conflicts, missing hi-vis vests and walkway deviations as they happen."
      image="/images/near-miss.jpg"
      imageAlt="Warehouse aisle where people and MHE share space"
      faqs={nearMissGuideFaqs}
      currentPath="/warehouse-near-miss-detection"
    >
      <GuideSection title="What UK warehouse teams need from near-miss detection">
        <p>
          Most sites still judge safety on lagging numbers: RIDDOR reportables, lost-time injuries and first-aid cases. Those records arrive after someone has already been hurt. Operations, CI and SHEQ teams also need the near misses that come first, while there is still time to act.
        </p>
        <p>
          node records those events as they happen. It flags a missing hi-vis vest, a pedestrian outside the walkway or a person too close to moving MHE, and alerts the supervisor while the risk is live. Near misses that would go unreported become data you can review.
        </p>
      </GuideSection>

      <GuideSection title="A standalone system, not a CCTV add-on">
        <p>
          node is a standalone, self-contained system. It uses its own cameras and its own network. It is not connected to your IT network or CCTV. Processing stays on site, with no cloud required.
        </p>
        <p>
          Edge AI evaluates safety events in under 100ms, with no video upload. Each event is saved as a short annotated clip with time and event type, ready for an investigation or a toolbox talk. A site-wide safety score and trends by shift and area support daily huddles, shift handovers and SHEQ reviews.
        </p>
      </GuideSection>

      <GuideSection title="What node detects on the warehouse floor">
        <ul className="list-disc pl-5 space-y-2">
          <li>Pedestrian and MHE proximity conflicts, including a person too close to a forklift or other moving equipment.</li>
          <li>Missing hi-vis vests.</li>
          <li>Walkway deviations, where a person is outside the marked pedestrian route.</li>
        </ul>
        <p>
          Alerts go to supervisors on site. The same events feed trend data for CI teams looking at layout, crossings and congestion, by area rather than by individual performance.
        </p>
      </GuideSection>

      <GuideSection title="Install time and what stays on site">
        <p>
          Most sites are live within 2-4 weeks from contract signature, including pilot tuning. We fit and manage the edge hardware. Video processing is on-prem. The system supports your safe systems of work. It does not replace them.
        </p>
        <p>
          Praxis GB is based in Manchester and builds node for UK warehouse and logistics sites where people and MHE share space, including fulfilment, cold chain, manufacturing, ports, automotive distribution and pharma warehouses.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
