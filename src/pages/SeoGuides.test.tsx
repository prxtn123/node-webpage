import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import WarehouseNearMissDetection from "./WarehouseNearMissDetection";
import ForkliftPedestrianProximity from "./ForkliftPedestrianProximity";
import HiVisWalkwayCompliance from "./HiVisWalkwayCompliance";
import WarehouseSafetyIndicators from "./WarehouseSafetyIndicators";
import Resources from "./Resources";

function renderAt(path: string, page: ReactNode) {
  return render(<MemoryRouter initialEntries={[path]}>{page}</MemoryRouter>);
}

describe("UK buyer-intent guides", () => {
  it("renders the near-miss detection guide with factual product claims", () => {
    renderAt("/warehouse-near-miss-detection", <WarehouseNearMissDetection />);
    expect(
      screen.getByRole("heading", { name: "Warehouse near-miss detection software for UK sites" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/standalone, self-contained system/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/2-4 weeks/).length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/—/);
  });

  it("renders the proximity monitoring guide", () => {
    renderAt("/forklift-pedestrian-proximity-monitoring", <ForkliftPedestrianProximity />);
    expect(
      screen.getByRole("heading", { name: "Forklift and pedestrian proximity monitoring for warehouses" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/2.5m\+/).length).toBeGreaterThan(0);
  });

  it("renders the hi-vis and walkway guide", () => {
    renderAt("/hi-vis-ppe-walkway-compliance", <HiVisWalkwayCompliance />);
    expect(
      screen.getByRole("heading", { name: "Automated hi-vis PPE and walkway compliance" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/does not replace them/).length).toBeGreaterThan(0);
  });

  it("renders the leading and lagging indicators guide", () => {
    renderAt("/warehouse-safety-indicators", <WarehouseSafetyIndicators />);
    expect(
      screen.getByRole("heading", { name: "Leading vs lagging warehouse safety indicators" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/RIDDOR/).length).toBeGreaterThan(0);
  });

  it("lists the guides on the resources page", () => {
    renderAt("/resources", <Resources />);
    expect(screen.getByRole("heading", { name: "Warehouse safety guides" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /View resource/i }).length).toBeGreaterThan(3);
    expect(screen.getByText("Warehouse near-miss detection software UK")).toBeInTheDocument();
    expect(screen.getByText("Leading vs lagging warehouse safety indicators")).toBeInTheDocument();
  });
});
