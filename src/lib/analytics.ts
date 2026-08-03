export type EditorialEvent =
  | { name: "search"; query: string; resultCount: number }
  | { name: "filter_use"; filter: string; value: string }
  | { name: "article_completion"; slug: string }
  | { name: "newsletter_submission"; status: "success" | "error" | "configuration" }
  | { name: "opportunity_exploration"; slug: string };

export interface AnalyticsAdapter {
  track(event: EditorialEvent): void | Promise<void>;
}

export const analytics: AnalyticsAdapter = {
  track(event) {
    if (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "none" || !process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER) return;
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("money-in-the-law:analytics", { detail: event }));
  },
};
