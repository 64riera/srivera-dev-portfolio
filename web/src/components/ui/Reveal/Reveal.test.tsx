import { act, render, screen } from "@testing-library/react";
import { installIntersectionObserverMock } from "@/test-utils/mockIntersectionObserver";
import { Reveal } from "./Reveal";
import styles from "./Reveal.module.css";

describe("Reveal", () => {
  let io: ReturnType<typeof installIntersectionObserverMock>;

  beforeEach(() => {
    jest.useFakeTimers();
    io = installIntersectionObserverMock();
  });

  afterEach(() => {
    io.restore();
    jest.useRealTimers();
  });

  it("renders as a div by default and is not visible until it intersects", () => {
    render(<Reveal>content</Reveal>);
    const el = screen.getByText("content");

    expect(el.tagName).toBe("DIV");
    expect(el.className).not.toContain(styles.visible);
  });

  it("adds the visible class once the element intersects", () => {
    render(<Reveal>content</Reveal>);
    const el = screen.getByText("content");

    act(() => {
      io.triggerIntersection(el, true);
      jest.advanceTimersByTime(0);
    });

    expect(el.className).toContain(styles.visible);
  });

  it("renders as the given element type and keeps extra props", () => {
    render(
      <Reveal as="section" aria-label="hero">
        content
      </Reveal>,
    );
    const el = screen.getByRole("region", { name: "hero" });

    expect(el.tagName).toBe("SECTION");
  });
});
