import PropTypes from "prop-types";
import TextLink from "../common/TextLink";
import { formatList, formatShortDate } from "../../utils/term";

const summarise = {
  term: ({ term }) => ({
    when: formatShortDate(term.startDate),
    what: `${term.name} begins`,
  }),
  closure: ({ name, term, hasStarted }) => ({
    when: hasStarted ? "Now" : `After ${formatShortDate(term.endDate)}`,
    what: `Closed throughout ${name}`,
  }),
  free: ({ dates }) => ({
    when: formatList(dates.map(formatShortDate)),
    what: "Free sessions for existing and new participants",
  }),
};

/** A few lines on what follows the current term. TermDates has the detail. */
export default function DatesAheadSummary({ items, detailsTo }) {
  return (
    <div className="max-w-[34rem]">
      <h3 className="text-xl font-semibold">Coming up</h3>
      <dl className="mt-3">
        {items.map((item) => {
          const { when, what } = summarise[item.type](item);
          return (
            <div
              key={item.id}
              className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-5 border-t border-rule py-2.5 leading-snug"
            >
              <dt className="text-ink-soft">{when}</dt>
              <dd className="font-medium">{what}</dd>
            </div>
          );
        })}
      </dl>
      <p className="tbm-link-row mt-4">
        <TextLink to={detailsTo}>See all term dates</TextLink>
      </p>
    </div>
  );
}

DatesAheadSummary.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["term", "closure", "free"]).isRequired,
    }),
  ).isRequired,
  detailsTo: PropTypes.string.isRequired,
};
