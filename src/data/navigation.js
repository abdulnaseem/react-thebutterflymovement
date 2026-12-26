import { programmeHref, programmes } from "./programmes";

const programmeLinks = [
  ...programmes.map((programme) => ({
    id: programme.id,
    label: programme.name,
    detail: programme.discipline,
    to: programmeHref(programme),
  })),
  { id: "all-programmes", label: "All programmes", to: "/projects" },
];

const aboutLinks = [
  { id: "founder", label: "Founder", to: "/founder" },
  { id: "team", label: "Meet Our Team", to: "/team" },
];

export const mainNavigation = [
  { id: "home", label: "Home", to: "/" },
  { id: "story", label: "Our Story", to: "/our-story" },
  { id: "programmes", label: "Programmes", children: programmeLinks },
  { id: "about", label: "About", children: aboutLinks },
  { id: "contact", label: "Contact", to: "/contact" },
];

export const footerNavigation = [
  { id: "programmes", label: "Programmes", links: programmeLinks },
  {
    id: "organisation",
    label: "The organisation",
    links: [
      { id: "home", label: "Home", to: "/" },
      { id: "story", label: "Our Story", to: "/our-story" },
      ...aboutLinks,
      { id: "contact", label: "Contact", to: "/contact" },
    ],
  },
];
