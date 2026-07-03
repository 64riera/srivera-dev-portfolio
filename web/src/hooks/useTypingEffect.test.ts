import { act, renderHook } from "@testing-library/react";
import { useTypingEffect } from "./useTypingEffect";

describe("useTypingEffect", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("starts with an empty string", () => {
    const { result } = renderHook(() => useTypingEffect("Hi", 10));
    expect(result.current).toBe("");
  });

  it("reveals the text one character at a time", () => {
    const { result } = renderHook(() => useTypingEffect("Hi", 10));

    act(() => {
      jest.advanceTimersByTime(10);
    });
    expect(result.current).toBe("");

    act(() => {
      jest.advanceTimersByTime(10);
    });
    expect(result.current).toBe("H");

    act(() => {
      jest.advanceTimersByTime(10);
    });
    expect(result.current).toBe("Hi");
  });

  it("stops advancing once the full text has been typed", () => {
    const { result } = renderHook(() => useTypingEffect("Hi", 10));

    act(() => {
      jest.advanceTimersByTime(10 * 10);
    });

    expect(result.current).toBe("Hi");
  });

  it("restarts from empty when the text prop changes", () => {
    const { result, rerender } = renderHook(({ text }) => useTypingEffect(text, 10), {
      initialProps: { text: "Hi" },
    });

    act(() => {
      jest.advanceTimersByTime(30);
    });
    expect(result.current).toBe("Hi");

    rerender({ text: "Bye" });
    expect(result.current).toBe("Hi");

    act(() => {
      jest.advanceTimersByTime(10);
    });
    expect(result.current).toBe("");
  });

  it("clears the interval on unmount", () => {
    const clearIntervalSpy = jest.spyOn(global, "clearInterval");
    const { unmount } = renderHook(() => useTypingEffect("Hi", 10));

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });
});
