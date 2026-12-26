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

export const formatDate = (isoDate) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(toDate(isoDate));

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

/**
 * Where a "join" button should lead. When registration is closed it becomes a
 * link to the contact page rather than a dead end.
 */
export const getRegistrationLink = (registration, openLabel) =>
  registration.status === "open"
    ? { label: openLabel, to: registration.url }
    : { label: "Ask about places", to: "/contact" };

/** Term dates, fee, trial and venue, ready for <FactList>. */
export const getTermFacts = ({ term, fee, firstSessionFree, venue }) => {
  const finished = getTermPhase(term) === "finished";

  return [
    {
      label: finished ? "Last term" : "Term",
      value: term.name,
      detail: `${formatDate(term.startDate)} to ${formatDate(term.endDate)}`,
    },
    {
      label: finished ? "Last term’s fee" : "Fee",
      value: formatFee(fee.amount),
      detail: fee.basis,
    },
    ...(firstSessionFree
      ? [{ label: "First session", value: "Free trial" }]
      : []),
    { label: "Venue", value: venue.name, detail: venue.address },
  ];
};
