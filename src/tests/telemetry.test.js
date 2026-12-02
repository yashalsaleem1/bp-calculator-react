import { describe, it, expect, vi, beforeEach } from "vitest";

const mockInstance = vi.hoisted(() => ({
  loadAppInsights: vi.fn(),
  trackPageView: vi.fn(),
  trackEvent: vi.fn(),
  trackException: vi.fn(),
}));

vi.mock("@microsoft/applicationinsights-web", () => ({
  ApplicationInsights: vi.fn(function () {
    return mockInstance;
  }),
}));

describe("telemetry", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("does nothing without a connection string", async () => {
    const telemetry = await import("../services/telemetry");
    telemetry.initTelemetry();
    telemetry.trackEvent("Test", { a: 1 });
    telemetry.trackError("boom");
    expect(mockInstance.loadAppInsights).not.toHaveBeenCalled();
    expect(mockInstance.trackEvent).not.toHaveBeenCalled();
  });

  it("tracks page views, events and errors when configured", async () => {
    vi.stubEnv("VITE_APPINSIGHTS_CONNECTION_STRING", "InstrumentationKey=test");
    const telemetry = await import("../services/telemetry");
    telemetry.initTelemetry();
    telemetry.initTelemetry();
    telemetry.trackEvent("Test", { a: 1 });
    telemetry.trackError("boom");
    expect(mockInstance.loadAppInsights).toHaveBeenCalledTimes(1);
    expect(mockInstance.trackPageView).toHaveBeenCalledTimes(1);
    expect(mockInstance.trackEvent).toHaveBeenCalledWith(
      { name: "Test" },
      { a: 1 },
    );
    expect(mockInstance.trackException).toHaveBeenCalledTimes(1);
  });
});
