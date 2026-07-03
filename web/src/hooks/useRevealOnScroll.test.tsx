import { act, render, screen } from "@testing-library/react";
import { installIntersectionObserverMock } from "@/test-utils/mockIntersectionObserver";
import { useRevealOnScroll } from "./useRevealOnScroll";

function RevealProbe({ delay }: { delay?: number }) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(delay);
  return <div ref={ref} data-testid="probe" data-visible={isVisible} />;
}

describe("useRevealOnScroll", () => {
  let io: ReturnType<typeof installIntersectionObserverMock>;

  beforeEach(() => {
    jest.useFakeTimers();
    io = installIntersectionObserverMock();
  });

  afterEach(() => {
    io.restore();
    jest.useRealTimers();
  });

  it("starts hidden", () => {
    render(<RevealProbe />);
    expect(screen.getByTestId("probe")).toHaveAttribute("data-visible", "false");
  });

  it("becomes visible after the element intersects and the delay elapses", () => {
    render(<RevealProbe delay={200} />);
    const el = screen.getByTestId("probe");

    act(() => {
      io.triggerIntersection(el, true);
    });
    expect(el).toHaveAttribute("data-visible", "false");

    act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(el).toHaveAttribute("data-visible", "true");
  });

  it("ignores non-intersecting entries", () => {
    render(<RevealProbe />);
    const el = screen.getByTestId("probe");

    act(() => {
      io.triggerIntersection(el, false);
      jest.advanceTimersByTime(1000);
    });

    expect(el).toHaveAttribute("data-visible", "false");
  });

  it("disconnects the observer and clears the timeout on unmount", () => {
    const clearTimeoutSpy = jest.spyOn(global, "clearTimeout");
    const { unmount } = render(<RevealProbe delay={200} />);
    const el = screen.getByTestId("probe");

    act(() => {
      io.triggerIntersection(el, true);
    });
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
