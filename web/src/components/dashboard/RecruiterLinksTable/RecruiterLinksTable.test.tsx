import { render, screen } from "@testing-library/react";
import { RecruiterLinksTable } from "./RecruiterLinksTable";
import type { RecruiterLinkStats } from "@/lib/db/recruiterLinks";

const links: RecruiterLinkStats[] = [
  {
    code: "reclutador-de-google",
    label: "Reclutador de Google",
    createdAt: "2026-01-01T00:00:00.000Z",
    visitCount: 3,
    firstVisitAt: "2026-01-02T00:00:00.000Z",
    lastVisitAt: "2026-01-03T00:00:00.000Z",
    totalDurationSeconds: 180,
  },
  {
    code: "reclutador-sin-visitas",
    label: "Reclutador sin visitas",
    createdAt: "2026-01-01T00:00:00.000Z",
    visitCount: 0,
    firstVisitAt: null,
    lastVisitAt: null,
    totalDurationSeconds: 0,
  },
];

describe("RecruiterLinksTable", () => {
  it("renders visited vs. not-visited links with a link to the detail page", () => {
    render(<RecruiterLinksTable links={links} />);

    const visitedLink = screen.getByRole("link", { name: "Reclutador de Google" });
    expect(visitedLink).toHaveAttribute("href", "/dashboard/links/reclutador-de-google");

    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("Sí");
    expect(rows[2]).toHaveTextContent("No");
  });

  it("shows an empty state when there are no links", () => {
    render(<RecruiterLinksTable links={[]} />);
    expect(
      screen.getByText("Todavía no has creado ningún link de reclutador."),
    ).toBeInTheDocument();
  });
});
