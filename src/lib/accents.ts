import type { ServiceAccent } from "./site-config";

/**
 * Centralized accent → Tailwind class lookup so per-service color decisions
 * live in one place rather than scattered across components. Each accent is
 * used as a small mark (line/dot) or a soft tint — never as body text color,
 * since none of these accents pass text contrast against the light canvas.
 */
export const accentClasses: Record<
  ServiceAccent,
  { mark: string; tint: string }
> = {
  bay: { mark: "bg-bay", tint: "bg-bay-mist" },
  sand: { mark: "bg-dusty-sand", tint: "bg-pale-sand" },
  coastal: { mark: "bg-coastal", tint: "bg-coastal/15" },
  terracotta: { mark: "bg-terracotta", tint: "bg-terracotta/12" },
};
