import "@testing-library/jest-dom";
import { installIntersectionObserverMock } from "@/test-utils/mockIntersectionObserver";

// jsdom has no IntersectionObserver. Most component tests render sections
// that use it indirectly via <Reveal> and don't care about triggering
// visibility, so install a passive default here. Tests that need to control
// intersection manually (hooks, Reveal, AnimatedCounter) call
// installIntersectionObserverMock() again locally and restore() afterwards.
installIntersectionObserverMock();
