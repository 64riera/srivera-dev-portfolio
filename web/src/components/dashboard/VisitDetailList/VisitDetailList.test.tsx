import { render, screen } from "@testing-library/react";
import { VisitDetailList } from "./VisitDetailList";
import type { VisitDetail } from "@/lib/db/visits";

const visit: VisitDetail = {
  id: "visit-1",
  startedAt: "2026-01-01T10:00:00.000Z",
  lastSeenAt: "2026-01-01T10:02:00.000Z",
  durationSeconds: 125,
  maxScrollPercent: 80,
  browser: "Chrome",
  os: "macOS",
  deviceType: "desktop",
  ipCountry: "Mexico",
  ipCity: "CDMX",
  sections: [{ section: "about", timeSeconds: 10 }],
  pages: [{ path: "/", viewedAt: "2026-01-01T10:00:00.000Z" }],
};

describe("VisitDetailList", () => {
  it("renders visit metadata, sections and pages", () => {
    render(<VisitDetailList visits={[visit]} />);

    expect(screen.getByText("2m 5s")).toBeInTheDocument();
    expect(screen.getByText("80% scroll")).toBeInTheDocument();
    expect(screen.getByText("desktop · Chrome · macOS")).toBeInTheDocument();
    expect(screen.getByText("CDMX, Mexico")).toBeInTheDocument();
    expect(screen.getByText("about · 10s")).toBeInTheDocument();
    expect(screen.getByText("Páginas: /")).toBeInTheDocument();
  });

  it("shows an empty state when there are no visits", () => {
    render(<VisitDetailList visits={[]} />);
    expect(screen.getByText("Este link todavía no ha sido visitado.")).toBeInTheDocument();
  });
});
