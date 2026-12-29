import type { PostHog } from "posthog-js";

// posthog-js is ~60KB of JS, so it is loaded after the page is ready instead of
// being part of the initial bundle.
let client: PostHog | null = null;
let loading = false;
let shouldRecord: boolean | null = null;

function applyRecording() {
  if (!client || shouldRecord === null) return;
  if (shouldRecord) client.startSessionRecording();
  else client.stopSessionRecording();
}

export async function loadAnalytics() {
  if (loading) return;
  loading = true;
  try {
    const { default: posthog } = await import("posthog-js");
    posthog.init("phc_A5kcMXBYlUbVZIFMG3tthbDBcyqXVEHrOMrhxd8MikR", {
      api_host: "https://app.posthog.com",
      ui_host: "https://us.posthog.com",
      capture_pageview: true,
      capture_pageleave: true,
      capture_exceptions: true,
      session_recording: {
        maskAllInputs: true,
        blockClass: "ph-no-capture",
      },
      debug: process.env.NODE_ENV === "development",
    });
    client = posthog;
    applyRecording();
  } catch {
    // Analytics must never break the page (offline, ad blockers, ...)
  }
}

/** Safe to call before PostHog has loaded; the last value is applied on load. */
export function setSessionRecording(on: boolean) {
  if (shouldRecord === on) return;
  shouldRecord = on;
  applyRecording();
}
