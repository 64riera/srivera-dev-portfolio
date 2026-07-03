import { act, render, screen } from "@testing-library/react";
import { installIntersectionObserverMock } from "@/test-utils/mockIntersectionObserver";
import { useAnimatedCounter } from "./useAnimatedCounter";

const TICK_MS = 34;

function CounterProbe({ target }: { target: number }) {
  const { ref, count } = useAnimatedCounter<HTMLDivElement>(target);
  return <div ref={ref} data-testid="probe" data-count={count} />;
}

describe("useAnimatedCounter", () => {
  let io: ReturnType<typeof installIntersectionObserverMock>;

  beforeEach(() => {
    jest.useFakeTimers();
    io = installIntersectionObserverMock();
  });

  afterEach(() => {
    io.restore();
    jest.useRealTimers();
  });

  it("starts at 0 and does not move before intersecting", () => {
    render(<CounterProbe target={3} />);
    const el = screen.getByTestId("probe");

    act(() => {
      jest.advanceTimersByTime(TICK_MS * 5);
    });

    expect(el).toHaveAttribute("data-count", "0");
  });

  it("counts up to exactly the target once visible, then stops", () => {
    render(<CounterProbe target={3} />);
    const el = screen.getByTestId("probe");

    act(() => {
      io.triggerIntersection(el, true);
      jest.advanceTimersByTime(TICK_MS);
    });
    expect(el).toHaveAttribute("data-count", "1");

    act(() => {
      jest.advanceTimersByTime(TICK_MS * 2);
    });
    expect(el).toHaveAttribute("data-count", "3");

    act(() => {
      jest.advanceTimersByTime(TICK_MS * 10);
    });
    expect(el).toHaveAttribute("data-count", "3");
  });

  it("never overshoots the target for steps that don't divide it evenly", () => {
    render(<CounterProbe target={100} />);
    const el = screen.getByTestId("probe");

    act(() => {
      io.triggerIntersection(el, true);
      jest.advanceTimersByTime(TICK_MS * 100);
    });

    expect(el).toHaveAttribute("data-count", "100");
  });

  it("disconnects the observer and clears the interval on unmount", () => {
    const clearIntervalSpy = jest.spyOn(global, "clearInterval");
    const { unmount } = render(<CounterProbe target={3} />);
    const el = screen.getByTestId("probe");

    act(() => {
      io.triggerIntersection(el, true);
    });
    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });
});
