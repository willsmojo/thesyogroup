export type BookingProvider = "calendly" | "cal" | "link";

export type NavLink = {
  label: string;
  href: string;
};

export const SITE = {
  brandName: "the Syo Group",
  domain: "theSyoGroup.com",
  siteUrl: "https://theSyoGroup.com",
  tagline: "Your Embedded Tech Fiduciary.",
  email: "will@theSyoGroup.com",
  phone: "917-822-2010",
  linkedinUrl: "https://www.linkedin.com/in/williamelee",
  aiAssistantUrl: "https://hi-will.com",
  // Placeholder: paste a Calendly or Cal.com scheduling link here.
  bookingUrl: "" as string,
  bookingProvider: "calendly" as BookingProvider,
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Playbooks", href: "/playbooks" },
    { label: "About", href: "/about" },
  ] satisfies NavLink[],
} as const;
