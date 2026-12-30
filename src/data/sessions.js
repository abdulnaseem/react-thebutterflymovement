import { venues } from "./site";

/**
 * SESSIONS, TERM DATES, FEES AND REGISTRATION
 * -------------------------------------------
 * The one place to edit when dates or fees are announced. Dates are YYYY-MM-DD.
 *
 *   terms                 in date order. Leave out sessionDates and fee until
 *                         they are confirmed; the site then says that details
 *                         will follow. The fee is in pounds, per participant.
 *   terms[].sessionDates  every date a session runs, so not the ones missed
 *   terms[].noSessions    dates missed during the term. The reason follows
 *                         "due to"
 *   closures              breaks after a term, shown up to and including
 *                         showUntil
 *   freeSessionDates      free sessions that are not part of a term
 *   registration.status   "open" or "closed"
 *   registration.url      the external sign-up page
 *   sessions              ages, times in 24-hour HH:MM, what the class covers
 *                         (focus) and who leads it
 *
 * The site works out the rest from today's date: which term to show, what is
 * coming up, and when to stop mentioning it (see src/utils/term.js).
 */
export const brawlersBoxing = {
  terms: [
    {
      id: "winter-2027",
      name: "Winter Term 2027",
      startDate: "2027-01-02",
      endDate: "2027-02-06",
      sessionDates: [
        "2027-01-02",
        "2027-01-09",
        "2027-01-23",
        "2027-01-30",
        "2027-02-06",
      ],
      noSessions: [{ date: "2027-01-16", reason: "the hall being booked" }],
      fee: 50,
    },
    {
      id: "spring-2027",
      name: "Spring Term 2027",
      startDate: "2027-04-03",
      endDate: "2027-06-26",
    },
  ],
  closures: [
    {
      id: "ramadhan-2027",
      name: "Ramadhan",
      afterTerm: "winter-2027",
      showUntil: "2027-03-19",
    },
  ],
  freeSessionDates: ["2027-03-20", "2027-03-27"],
  firstSessionFree: true,
  registration: {
    status: "open",
    url: "https://signup.thebutterflymovement.health/signup",
  },
  day: "Saturday",
  venue: venues.osmaniTrust,
  sessions: [
    {
      id: "turtles",
      name: "Turtles",
      focus: "Little champions",
      coach: "Coach H & Team",
      ages: { min: 4, max: 7 },
      start: "12:15",
      end: "13:00",
    },
    {
      id: "cubs",
      name: "Cubs",
      focus: "Boxing fundamentals",
      coach: "Coach H & Team",
      ages: { min: 8, max: 11 },
      start: "13:00",
      end: "13:55",
    },
    {
      id: "tigers",
      name: "Tigers",
      focus: "Technical boxing",
      coach: "Coach H & Team",
      note: "Boys only",
      ages: { min: 12, max: 17 },
      start: "14:00",
      end: "15:00",
    },
    {
      id: "girls",
      name: "Girls Only",
      focus: "Boxing and confidence",
      coach: "Female Instructor & Team",
      ages: { min: 11, max: 16 },
      start: "15:00",
      end: "16:00",
    },
  ],
};
