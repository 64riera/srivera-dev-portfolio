import { act, render, screen } from "@testing-library/react";
import { installIntersectionObserverMock } from "@/test-utils/mockIntersectionObserver";
import { AnimatedCounter } from "./AnimatedCounter";

describe("AnimatedCounter", () => {
  let io: ReturnType<typeof installIntersectionObserverMock>;

  beforeEach(() => {
    jest.useFakeTimers();
    io = installIntersectionObserverMock();
  });

  afterEach(() => {
    io.restore();
    jest.useRealTimers();
  });

  it("renders 0 before it becomes visible", () => {
    render(<AnimatedCounter target={10} className="stat" />);
    expect(screen.getByText("0")).toHaveClass("stat");
  });

  it("counts up to the target once visible", () => {
    render(<AnimatedCounter target={3} />);
    const el = screen.getByText("0");

    act(() => {
      io.triggerIntersection(el, true);
      jest.advanceTimersByTime(34 * 3);
    });

    expect(screen.getByText("3")).toBeInTheDocument();
  });
});
