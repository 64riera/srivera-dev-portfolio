import { render, waitFor } from "@testing-library/react";
import { installIntersectionObserverMock } from "@/test-utils/mockIntersectionObserver";
import { VisitorTracker } from "./VisitorTracker";

const mockUsePathname = jest.fn(() => "/");
jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

function setupSections() {
  document.body.innerHTML = `
    <div id="about"></div>
    <div id="experience"></div>
    <div id="project"></div>
    <div id="stack"></div>
    <div id="education"></div>
    <div id="contact"></div>
  `;
}

function readBlobAsText(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(blob);
  });
}

function mockVisitFetch(visitId = "visit-123") {
  return jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ visitId }),
  });
}

describe("VisitorTracker", () => {
  const originalFetch = global.fetch;
  const originalSendBeacon = navigator.sendBeacon;

  beforeEach(() => {
    mockUsePathname.mockReturnValue("/");
    window.sessionStorage.clear();
    document.cookie = "sr_uid=; path=/; max-age=0";
    setupSections();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    Object.defineProperty(navigator, "sendBeacon", {
      value: originalSendBeacon,
      configurable: true,
    });
  });

  it("renders nothing", () => {
    global.fetch = mockVisitFetch() as unknown as typeof fetch;
    const { container } = render(<VisitorTracker />);
    expect(container).toBeEmptyDOMElement();
  });

  it("creates a visit on mount and persists the id in sessionStorage", async () => {
    const fetchMock = mockVisitFetch();
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<VisitorTracker />);

    await waitFor(() => expect(window.sessionStorage.getItem("sr_visit_id")).toBe("visit-123"));

    expect(fetchMock).toHaveBeenCalledWith("/api/track/visit", expect.objectContaining({ method: "POST" }));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(typeof body.visitorUid).toBe("string");
    expect(body.isReturning).toBe(false);
    expect(document.cookie).toContain("sr_uid=");
  });

  it("marks the visitor as returning when sr_uid cookie already exists", async () => {
    document.cookie = "sr_uid=existing-uid; path=/";
    const fetchMock = mockVisitFetch();
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<VisitorTracker />);

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body.visitorUid).toBe("existing-uid");
    expect(body.isReturning).toBe(true);
  });

  it("reuses an existing visit id from sessionStorage without creating a new one", async () => {
    window.sessionStorage.setItem("sr_visit_id", "existing-id");
    const fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<VisitorTracker />);
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("does not track while on /dashboard", async () => {
    mockUsePathname.mockReturnValue("/dashboard");
    const fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<VisitorTracker />);
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a heartbeat with section dwell time when the tab becomes hidden", async () => {
    const { triggerIntersection, restore } = installIntersectionObserverMock();
    const fetchMock = mockVisitFetch();
    global.fetch = fetchMock as unknown as typeof fetch;
    const sendBeaconMock = jest.fn(() => true);
    Object.defineProperty(navigator, "sendBeacon", {
      value: sendBeaconMock,
      configurable: true,
    });

    render(<VisitorTracker />);
    await waitFor(() => expect(window.sessionStorage.getItem("sr_visit_id")).toBe("visit-123"));

    triggerIntersection(document.getElementById("about")!, true);
    await new Promise((resolve) => setTimeout(resolve, 20));

    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));

    expect(sendBeaconMock).toHaveBeenCalledWith("/api/track/heartbeat", expect.any(Blob));
    const [, blob] = sendBeaconMock.mock.calls[0];
    const payload = JSON.parse(await readBlobAsText(blob as Blob));
    expect(payload.visitId).toBe("visit-123");
    expect(payload.sections).toEqual([{ section: "about", timeSeconds: expect.any(Number) }]);

    restore();
  });
});
