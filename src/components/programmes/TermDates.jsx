import PropTypes from "prop-types";
import {
  DETAILS_TO_FOLLOW,
  formatDate,
  formatDay,
  formatFee,
  formatSessionCount,
  formatShortDate,
  getTermPhase,
  isConfirmed,
} from "../../utils/term";

const termLabels = { upcoming: "Upcoming term", current: "Current term" };

function DateList({ dates }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
      {dates.map((date) => (
        <li key={date}>{formatShortDate(date)}</li>
      ))}
    </ul>
  );
}

const rows = {
  term: ({ term }) => ({
    label: termLabels[getTermPhase(term)],
    title: term.name,
    when: `${formatDate(term.startDate)} to ${formatDate(term.endDate)}`,
    details: isConfirmed(term) ? (
      <>
        <p>
          {formatFee(term.fee)} per participant for{" "}
          {formatSessionCount(term.sessionDates.length)}:
        </p>
        <DateList dates={term.sessionDates} />
        {term.noSessions?.map(({ date, reason }) => (
          <p key={date}>
            No sessions on {formatDay(date)} due to {reason}.
          </p>
        ))}
      </>
    ) : (
      <p>{DETAILS_TO_FOLLOW}</p>
    ),
  }),
  closure: ({ name, term, hasStarted }, programmeName) => ({
    label: "Break",
    title: `Closed for ${name}`,
    when: `After ${formatDate(term.endDate)}`,
    details: (
      <p>
        {programmeName} {hasStarted ? "is" : "will be"} closed throughout {name},
        following the final {term.name} session on {formatDay(term.endDate)}.
      </p>
    ),
  }),
  free: ({ dates }) => ({
    label: "Free, not part of a term",
    title: "Free boxing sessions",
    when: dates.map(formatDate).join(" and "),
    details: (
      <p>
        Open to all existing participants and prospective new members. Further
        information will be confirmed closer to the time.
      </p>
    ),
  }),
};

/** Terms, breaks and free sessions still to come, in date order. */
export default function TermDates({ items, programmeName }) {
  return (
    <ul className="mt-7 lg:mt-8">
      {items.map((item) => {
        const { label, title, when, details } = rows[item.type](
          item,
          programmeName,
        );
        return (
          <li
            key={item.id}
            className="grid gap-x-12 gap-y-3 border-t border-rule py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            <div>
              <p className="text-[0.9375rem] text-ink-soft">{label}</p>
              <h3 className="mt-0.5 text-xl font-semibold leading-tight tracking-tight lg:text-2xl">
                {title}
              </h3>
              <p className="mt-1.5">{when}</p>
            </div>
            <div className="max-w-[42rem] space-y-1.5 text-pretty">{details}</div>
          </li>
        );
      })}
    </ul>
  );
}

DateList.propTypes = {
  dates: PropTypes.arrayOf(PropTypes.string).isRequired,
};

TermDates.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["term", "closure", "free"]).isRequired,
    }),
  ).isRequired,
  programmeName: PropTypes.string.isRequired,
};
