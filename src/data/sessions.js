import { venues } from "./site";

/**
 * SESSIONS, TERM DATES, FEES AND REGISTRATION
 * -------------------------------------------
 * The one place to edit when a new term is announced:
 *
 *   term.name / startDate / endDate   dates are YYYY-MM-DD
 *   fee.amount / fee.basis            amount is in pounds
 *   registration.status               "open" or "closed"
 *   registration.url                  the external sign-up page
 *   sessions                          ages, times in 24-hour HH:MM, what the
 *                                     class covers (focus) and who leads it
 *
 * Labels, the overall age range and the "term has finished" message are all
 * worked out from these values (see src/utils/term.js).
 */
export const brawlersBoxing = {
  term: {
    name: "Autumn Term 2026",
    startDate: "2026-10-10",
    endDate: "2026-12-26",
  },
  fee: {
    amount: 100,
    basis: "Per child for the full 3-month programme",
  },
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
