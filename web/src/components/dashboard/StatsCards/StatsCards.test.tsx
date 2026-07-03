import { render, screen } from "@testing-library/react";
import { StatsCards } from "./StatsCards";
import type { VisitSummary } from "@/lib/db/visits";

const summary: VisitSummary = {
  totalVisits: 12,
  uniqueVisitors: 9,
  returningVisits: 3,
  avgDurationSeconds: 95,
  visitsToday: 2,
  visitsThisWeek: 7,
};

describe("StatsCards", () => {
  it("renders every metric with its formatted value", () => {
    render(<StatsCards summary={summary} />);

    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("9")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("1m 35s")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("7")).toBeInTheDocument();
  });
});
