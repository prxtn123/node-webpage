import GuideLayout, { GuideSection } from "@/components/GuideLayout";
import { complianceGuideFaqs } from "@/content/faqs";

export default function HiVisWalkwayCompliance() {
  return (
    <GuideLayout
      eyebrow="PPE and walkway checks"
      title="Automated hi-vis PPE and walkway compliance"
      intro="node checks missing hi-vis vests and walkway deviations on every shift. Each event is logged with a short clip and timestamp, giving SHEQ teams evidence for audits and investigations."
      image="/images/compliance.jpg"
      imageAlt="Warehouse operations area where hi-vis and walkway rules apply"
      faqs={complianceGuideFaqs}
      currentPath="/hi-vis-ppe-walkway-compliance"
    >
      <GuideSection title="Checks that run on every shift">
        <p>
          Manual walk-rounds catch a sample of the day. node checks PPE and walkways continuously. It flags a missing hi-vis vest or a pedestrian outside the walkway, and alerts the supervisor while the risk is live.
        </p>
        <p>
          The same system also records pedestrian and MHE proximity conflicts. Together those events give a fuller picture of floor discipline than an end-of-week count of reported incidents.
        </p>
      </GuideSection>

      <GuideSection title="Evidence for audits and investigations">
        <p>
          Every event is logged with a clip and timestamp. That audit trail supports internal and customer audits and investigations. Annotated clips mark what was detected and when. The record supports your safe systems of work. It does not replace them.
        </p>
        <p>
          SHEQ teams can use the clips in toolbox talks and shift handovers. CI teams can look at repeated walkway deviations by area and time, then review layout, markings and congestion.
        </p>
      </GuideSection>

      <GuideSection title="On-site processing and a standalone install">
        <p>
          node is a standalone, self-contained system. It uses its own cameras and its own network. It is not connected to your IT network or CCTV. Processing stays on site, with no cloud required. Edge AI evaluates events in under 100ms, with no video upload.
        </p>
        <p>
          Most sites are live within 2-4 weeks from contract signature, including pilot tuning. We fit and manage the edge hardware. A site-wide safety score and trends by shift and area sit alongside the clips, for daily huddles and SHEQ reviews.
        </p>
      </GuideSection>

      <GuideSection title="What this page does not claim">
        <p>
          node currently detects missing hi-vis vests, walkway deviations and pedestrian or MHE proximity conflicts. It is not a substitute for site rules, training, barriers or pedestrian routes. It records the events those controls are meant to prevent, so teams can see where the controls are under strain.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
