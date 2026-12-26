import GuideLayout, { GuideSection } from "@/components/GuideLayout";
import { indicatorsGuideFaqs } from "@/content/faqs";

export default function WarehouseSafetyIndicators() {
  return (
    <GuideLayout
      eyebrow="SHEQ measurement"
      title="Leading vs lagging warehouse safety indicators"
      intro="Most UK sites judge warehouse safety on lagging numbers: RIDDOR reportables, lost-time injuries and first-aid cases. node records the near misses that come before them, so teams can act while it is still a near miss."
      image="/images/site-logistics.jpg"
      imageAlt="Logistics yard and warehouse buildings at a UK distribution site"
      faqs={indicatorsGuideFaqs}
      currentPath="/warehouse-safety-indicators"
    >
      <GuideSection title="Lagging indicators, including RIDDOR">
        <p>
          Lagging indicators measure harm after it has happened. In UK warehouses that usually means RIDDOR reportables, lost-time injuries and first-aid cases. They remain necessary. RIDDOR is the legal route for specified injuries, diseases and dangerous occurrences. A low lagging count is useful, but it does not show how often people and MHE came close, how often hi-vis was missing, or how often someone left the walkway.
        </p>
        <p>
          If a site only reviews lagging numbers, the first clear signal can be an injury. Operations, CI and SHEQ teams then investigate after the fact, often from recollection rather than a clip of the event.
        </p>
      </GuideSection>

      <GuideSection title="Leading indicators node records">
        <p>
          Leading indicators look at conditions and events that come before harm. node records near misses as they happen: a person too close to moving MHE, a missing hi-vis vest, or a pedestrian outside the walkway. Those events become a site-wide safety score, short annotated clips and trend data by shift and area.
        </p>
        <p>
          Supervisors can use the score and trends in daily huddles, shift handovers and SHEQ reviews. CI teams can use event counts by shift, area and type in a PDCA or DMAIC review. The aim is to act while the event is still a near miss.
        </p>
      </GuideSection>

      <GuideSection title="How the two sets of numbers work together">
        <p>
          Leading indicators do not replace RIDDOR or the accident book. They sit in front of them. A site can keep reporting lagging outcomes as required, and still review near-miss rates, PPE gaps and walkway deviations each week. If leading indicators worsen, teams can change layout, supervision or local rules before those changes show up as injuries.
        </p>
        <p>
          node supports that review with evidence. Each event is logged with a clip and timestamp. The record supports your safe systems of work. It does not replace them, and it does not file RIDDOR reports for you.
        </p>
      </GuideSection>

      <GuideSection title="A practical measurement set for UK warehouses">
        <ul className="list-disc pl-5 space-y-2">
          <li>Lagging: RIDDOR reportables, lost-time injuries, first-aid cases.</li>
          <li>Leading: pedestrian and MHE proximity conflicts, missing hi-vis vests, walkway deviations.</li>
          <li>Review pack: site-wide safety score, short annotated clips, trend data by shift and area.</li>
        </ul>
        <p>
          node is a standalone, self-contained system with its own cameras and its own network. It is not connected to site IT or CCTV. Processing stays on site, with no cloud required, and most sites are live within 2-4 weeks.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
