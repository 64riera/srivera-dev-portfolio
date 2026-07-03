/**
 * jsdom does not implement IntersectionObserver. This installs a minimal
 * fake that lets a test manually decide when an observed element
 * "intersects", so hooks like useRevealOnScroll/useAnimatedCounter can be
 * exercised deterministically instead of relying on real scroll geometry.
 */
class MockIntersectionObserver implements IntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: ReadonlyArray<number> = [];
  private readonly observedTargets = new Set<Element>();

  constructor(
    private readonly callback: IntersectionObserverCallback,
    private readonly options?: IntersectionObserverInit,
  ) {
    MockIntersectionObserver.instances.push(this);
  }

  observe(target: Element): void {
    this.observedTargets.add(target);
  }

  unobserve(target: Element): void {
    this.observedTargets.delete(target);
  }

  disconnect(): void {
    this.observedTargets.clear();
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  trigger(target: Element, isIntersecting: boolean): void {
    if (!this.observedTargets.has(target)) return;
    const entry = { isIntersecting, target } as unknown as IntersectionObserverEntry;
    this.callback([entry], this);
  }
}

export function installIntersectionObserverMock() {
  MockIntersectionObserver.instances = [];
  const original = global.IntersectionObserver;
  global.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver;

  return {
    triggerIntersection(target: Element, isIntersecting = true): void {
      for (const instance of MockIntersectionObserver.instances) {
        instance.trigger(target, isIntersecting);
      }
    },
    restore(): void {
      global.IntersectionObserver = original;
    },
  };
}
