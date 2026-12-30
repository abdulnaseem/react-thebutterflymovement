const toDate = (isoDate) => new Date(`${isoDate}T12:00:00Z`);

/** Today's date in London as YYYY-MM-DD, whatever the visitor's time zone. */
export const londonToday = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

/** "upcoming", "current" or "finished". The last day still counts as current. */
export const getTermPhase = (term, today = londonToday()) => {
  if (today < term.startDate) return "upcoming";
  if (today > term.endDate) return "finished";
  return "current";
};

/** A term is confirmed once its fee and session dates are known. */
export const isConfirmed = (term) =>
  term.fee !== undefined && Boolean(term.sessionDates?.length);

/**
 * The term to tell people about: the one running now or, between terms, the
 * next one. When nothing further is planned it is the last one.
 */
export const getMainTerm = (terms, today = londonToday()) =>
  terms.find((term) => getTermPhase(term, today) !== "finished") ??
  terms[terms.length - 1];

/**
 * Everything still to come, in date order: terms, closures and free sessions.
 * Anything that is over drops out by itself.
 */
export const getDatesAhead = (
  { terms, closures, freeSessionDates },
  today = londonToday(),
) => {
  const freeDates = freeSessionDates.filter((date) => date >= today);

  return [
    ...terms
      .filter((term) => getTermPhase(term, today) !== "finished")
      .map((term) => ({
        type: "term",
        id: term.id,
        from: term.startDate,
        term,
      })),
    ...closures
      .filter((closure) => today <= closure.showUntil)
      .map((closure) => {
        const term = terms.find(({ id }) => id === closure.afterTerm);
        return {
          type: "closure",
          id: closure.id,
          from: term.endDate,
          name: closure.name,
          term,
          hasStarted: today > term.endDate,
        };
      }),
    ...(freeDates.length > 0
      ? [{ type: "free", id: "free", from: freeDates[0], dates: freeDates }]
      : []),
  ].sort((a, b) => a.from.localeCompare(b.from));
};

const dateFormatter = (options) => {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    ...options,
  });
  // Some browsers put a comma after the weekday.
  return (isoDate) => formatter.format(toDate(isoDate)).replace(",", "");
};

/** "2 January 2027" */
export const formatDate = dateFormatter({ year: "numeric" });

/** "2 January" */
export const formatShortDate = dateFormatter();

/** "Saturday 2 January" */
export const formatDay = dateFormatter({ weekday: "long" });

/** "a, b and c" */
export const formatList = (items) =>
  new Intl.ListFormat("en-GB", { type: "conjunction" }).format(items);

const numberWords = [
  "zero", "one", "two", "three", "four", "five",
  "six", "seven", "eight", "nine", "ten",
];

/** "five boxing sessions" */
export const formatSessionCount = (count) =>
  `${numberWords[count] ?? count} boxing ${count === 1 ? "session" : "sessions"}`;

/** "13:55" becomes "1:55pm". */
export const formatTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "am" : "pm";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")}${suffix}`;
};

export const formatFee = (amount) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);

export const formatAges = ({ min, max }) => `${min}–${max}`;

export const getAgeRange = (sessions) => ({
  min: Math.min(...sessions.map((session) => session.ages.min)),
  max: Math.max(...sessions.map((session) => session.ages.max)),
});

/** Whether people can sign up for this term, knowing what it costs. */
export const isTakingMembers = (term, registration, today = londonToday()) =>
  registration.status === "open" &&
  isConfirmed(term) &&
  getTermPhase(term, today) !== "finished";

/**
 * Where a "join" button should lead. When registration is closed it becomes a
 * link to the contact page rather than a dead end.
 */
export const getRegistrationLink = (registration, openLabel) =>
  registration.status === "open"
    ? { label: openLabel, to: registration.url }
    : { label: "Ask about places", to: "/contact" };

/** Said of a term whose fee and session dates are not confirmed. */
export const DETAILS_TO_FOLLOW =
  "Further information about fees, registration and confirmed session dates will be shared closer to the time.";

/** What to say about a term today, in a sentence or two. */
export const getTermAnnouncement = (term, today = londonToday()) => {
  const phase = getTermPhase(term, today);
  if (phase === "finished") {
    return `${term.name} has now finished. Please get in touch for details of the next term.`;
  }

  return [
    phase === "upcoming"
      ? `${term.name} begins on ${formatDay(term.startDate)} and runs until ${formatDay(term.endDate)}.`
      : `${term.name} is under way and runs until ${formatDay(term.endDate)}.`,
    ...(term.noSessions ?? [])
      .filter(({ date }) => date >= today)
      .map(
        ({ date, reason }) =>
          `There will be no sessions on ${formatDay(date)} due to ${reason}.`,
      ),
    ...(isConfirmed(term) ? [] : [DETAILS_TO_FOLLOW]),
  ].join(" ");
};

/** Term dates, fee, trial and venue, ready for <FactList>. */
export const getTermFacts = (
  { terms, firstSessionFree, venue },
  today = londonToday(),
) => {
  const term = getMainTerm(terms, today);
  const finished = getTermPhase(term, today) === "finished";

  return [
    {
      label: finished ? "Last term" : "Term",
      value: term.name,
      detail: `${formatDate(term.startDate)} to ${formatDate(term.endDate)}`,
    },
    {
      label: finished ? "Last term’s fee" : "Term fee",
      ...(isConfirmed(term)
        ? {
            value: formatFee(term.fee),
            detail: `Per participant for ${formatSessionCount(term.sessionDates.length)}`,
          }
        : { value: "To be confirmed" }),
    },
    ...(firstSessionFree
      ? [{ label: "First session", value: "Free trial" }]
      : []),
    { label: "Venue", value: venue.name, detail: venue.address },
  ];
};
