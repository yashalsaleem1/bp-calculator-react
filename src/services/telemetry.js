import { ApplicationInsights } from "@microsoft/applicationinsights-web";

let appInsights = null;

export function initTelemetry() {
  const connectionString = import.meta.env.VITE_APPINSIGHTS_CONNECTION_STRING;

  if (!connectionString || appInsights) {
    return;
  }

  appInsights = new ApplicationInsights({ config: { connectionString } });
  appInsights.loadAppInsights();
  appInsights.trackPageView();
}

export function trackEvent(name, properties) {
  if (appInsights) {
    appInsights.trackEvent({ name }, properties);
  }
}

export function trackError(error, properties) {
  if (appInsights) {
    appInsights.trackException({
      exception: error instanceof Error ? error : new Error(String(error)),
      properties,
    });
  }
}
