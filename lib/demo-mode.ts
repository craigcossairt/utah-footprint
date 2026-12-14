// next.config.ts sets the same mode for server routes and browser controls.
export type DemoMode = "fixtures" | "live";

export function demoMode(): DemoMode {
  return process.env.ECOSWITCH_DATA_MODE === "live" ? "live" : "fixtures";
}
