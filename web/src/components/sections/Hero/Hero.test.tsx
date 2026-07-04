import { act, screen } from "@testing-library/react";
import { render } from "@/test-utils/render";
import { fallbackContent as content } from "@/data/fallbackContent";
import { Hero } from "./Hero";

describe("Hero", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders the name, role and CTAs from the active language", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("SergioRivera");
    expect(screen.getByText(content.en.hero.role)).toBeInTheDocument();
    expect(screen.getByText(content.en.hero.sub)).toBeInTheDocument();
    expect(screen.getByText(content.en.hero.badge)).toBeInTheDocument();

    expect(screen.getByText(`${content.en.hero.cta1} →`)).toHaveAttribute("href", "#contact");
    expect(screen.getByText(content.en.hero.cta2)).toHaveAttribute("href", "#experience");
  });

  it("types out the terminal output fully over time", () => {
    render(<Hero />);
    const fullText = content.en.hero.typed;

    act(() => {
      jest.advanceTimersByTime(40 * (fullText.length + 1));
    });

    expect(screen.getByText(fullText)).toBeInTheDocument();
  });

  it("renders a stat cell with its label for every configured stat", () => {
    render(<Hero />);

    expect(screen.getByText(content.en.stats.s1)).toBeInTheDocument();
    expect(screen.getByText(content.en.stats.s2)).toBeInTheDocument();
    expect(screen.getByText(content.en.stats.s3)).toBeInTheDocument();
    expect(screen.getByText(content.en.stats.s4)).toBeInTheDocument();
  });
});
