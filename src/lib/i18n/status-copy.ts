import type { Locale } from "./config";

/** Copy for 404 / error screens. Kept separate so client boundaries stay small. */
export type StatusCopy = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  retry?: string;
};

export const notFoundCopy: Record<Locale, StatusCopy> = {
  nl: {
    eyebrow: "404",
    title: "Deze pagina kon niet worden gevonden.",
    body: "De pagina die u zoekt is mogelijk verplaatst of bestaat niet meer.",
    cta: "Terug naar de startpagina",
  },
  en: {
    eyebrow: "404",
    title: "This page could not be found.",
    body: "The page you are looking for may have moved or no longer exists.",
    cta: "Back to the homepage",
  },
};

export const errorCopy: Record<Locale, StatusCopy> = {
  nl: {
    eyebrow: "Fout",
    title: "Er is iets misgegaan.",
    body: "Er is een onverwachte fout opgetreden. Probeer het opnieuw of ga terug naar de startpagina.",
    retry: "Opnieuw proberen",
    cta: "Terug naar de startpagina",
  },
  en: {
    eyebrow: "Error",
    title: "Something went wrong.",
    body: "An unexpected error occurred. Please try again, or return to the homepage.",
    retry: "Try again",
    cta: "Back to the homepage",
  },
};
