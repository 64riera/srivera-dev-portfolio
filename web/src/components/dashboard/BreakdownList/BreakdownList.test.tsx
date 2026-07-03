import { render, screen } from "@testing-library/react";
import { BreakdownList } from "./BreakdownList";

describe("BreakdownList", () => {
  it("renders each row with its key and count", () => {
    render(
      <BreakdownList
        title="Dispositivo"
        rows={[
          { key: "desktop", count: 5 },
          { key: "mobile", count: 2 },
        ]}
      />,
    );

    expect(screen.getByText("Dispositivo")).toBeInTheDocument();
    expect(screen.getByText("desktop")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("mobile")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("shows an empty state when there are no rows", () => {
    render(<BreakdownList title="País" rows={[]} />);
    expect(screen.getByText("Sin datos todavía.")).toBeInTheDocument();
  });
});
