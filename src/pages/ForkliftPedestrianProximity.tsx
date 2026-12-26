import GuideLayout, { GuideSection } from "@/components/GuideLayout";
import { proximityGuideFaqs } from "@/content/faqs";

export default function ForkliftPedestrianProximity() {
  return (
    <GuideLayout
      eyebrow="MHE and pedestrian safety"
      title="Forklift and pedestrian proximity monitoring for warehouses"
      intro="node estimates how close people are to moving equipment and flags off-path movement before it becomes a collision. It is built for UK warehouses where forklifts and pedestrians share the same floor."
      image="/images/site-warehouse.jpg"
      imageAlt="Warehouse floor with space shared by pedestrians and materials handling equipment"
      faqs={proximityGuideFaqs}
      currentPath="/forklift-pedestrian-proximity-monitoring"
    >
      <GuideSection title="Distance, not just presence">
        <p>
          A person in the same aisle as a forklift is not always a conflict. The risk rises when the gap closes. node estimates how close people are to moving MHE and alerts when a person comes within the set distance of moving MHE, recorded on the site as 2.5m+.
        </p>
        <p>
          The same cameras also flag walkway deviations, so a pedestrian outside the marked route is recorded even when no vehicle is immediately beside them. Supervisors receive the alert while the risk is live.
        </p>
      </GuideSection>

      <GuideSection title="No forklift upgrades and no site network connection">
        <p>
          node is a standalone, self-contained system. It uses its own cameras and its own network. It is not connected to your IT network or CCTV, and it does not require forklift upgrades. Processing stays on site, with no cloud required.
        </p>
        <p>
          On-device edge AI evaluates the event in under 100ms. That matters on a busy floor, where a delayed alert is no use to the supervisor on shift.
        </p>
      </GuideSection>

      <GuideSection title="What operations and SHEQ teams get after an alert">
        <p>
          Each proximity event is saved as a short annotated clip with time and event type. The clip marks what was detected and when, so an investigation can rest on what happened. Events also feed a site-wide safety score and trend data by shift and area.
        </p>
        <p>
          CI teams can use the same record to see where traffic builds up, where routes cross and how long process steps take, then change layout and flow. The cameras show area activity. They are not used to score individual performance.
        </p>
      </GuideSection>

      <GuideSection title="Where this monitoring is used">
        <p>
          node is used on sites where people and MHE share space: e-commerce fulfilment, cold chain logistics, manufacturing and assembly, ports and terminals, automotive distribution and pharma warehouses. Most sites are live within 2-4 weeks from contract signature, including pilot tuning.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
