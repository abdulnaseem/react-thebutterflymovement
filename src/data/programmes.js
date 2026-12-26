/**
 * The programmes run by The Butterfly Movement, in display order.
 *
 * To rename a programme, change `name` here. `path` is the page it links to;
 * programmes without their own page link to their entry on the homepage.
 */
export const programmes = [
  {
    id: "brawlers-boxing",
    name: "Brawlers Boxing",
    discipline: "Youth boxing",
    description:
      "Structured weekly boxing sessions helping young people build confidence, fitness, discipline and belonging.",
    path: "/brawlers-boxing",
  },
  {
    id: "grappling",
    name: "Grappling",
    discipline: "Brazilian Jiu Jitsu and wrestling",
    description:
      "Grappling introduces young people and adults to Brazilian Jiu Jitsu, wrestling and submission grappling in a welcoming, structured and supportive environment.",
    path: "/grappling",
  },
  {
    id: "saved-by-the-bell",
    name: "Saved by the Bell",
    discipline: "Mentoring",
    description:
      "Using boxing as the doorway into positive conversations, emotional support and personal development.",
    path: null,
  },
  {
    id: "wise-workshops",
    name: "Wise Workshops",
    discipline: "Education",
    description:
      "Practical workshops that equip young people with awareness, confidence and real-world life skills.",
    path: null,
  },
];

export const programmeHref = (programme) =>
  programme.path ?? `/#${programme.id}`;

export const getProgramme = (id) =>
  programmes.find((programme) => programme.id === id);
