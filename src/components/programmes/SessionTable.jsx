import PropTypes from "prop-types";
import { formatAges, formatTime } from "../../utils/term";

/**
 * A real timetable: easy to scan, and read out correctly by screen readers.
 * `detailed` adds what each class covers and who leads it.
 */
export default function SessionTable({ caption, sessions, detailed = false }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b-2 border-ink text-[0.9375rem] text-ink-soft">
          <th scope="col" className="pb-2 pr-3 font-medium">Class</th>
          {detailed && (
            <th scope="col" className="hidden pb-2 pr-3 font-medium md:table-cell">
              Led by
            </th>
          )}
          <th scope="col" className="pb-2 pr-3 font-medium">Ages</th>
          <th scope="col" className="pb-2 text-right font-medium">Time</th>
        </tr>
      </thead>
      <tbody>
        {sessions.map((session) => (
          <tr key={session.id} className="border-b border-rule">
            <th
              scope="row"
              className="py-4 pr-3 align-baseline text-xl font-semibold leading-tight sm:text-[1.75rem] lg:py-5"
            >
              {session.name}{" "}
              {session.note && (
                <span className="block text-[0.9375rem] font-medium text-ink-soft sm:ml-3 sm:inline">
                  {session.note}
                </span>
              )}
              {detailed && (
                <span className="mt-1 block text-base font-normal leading-snug text-ink-soft">
                  {session.focus}
                  <span className="block md:hidden">
                    Led by {session.coach}
                  </span>
                </span>
              )}
            </th>
            {detailed && (
              <td className="hidden py-4 pr-3 align-baseline md:table-cell lg:py-5">
                {session.coach}
              </td>
            )}
            <td className="whitespace-nowrap py-4 pr-3 align-baseline sm:text-xl lg:py-5">
              {formatAges(session.ages)}
            </td>
            <td className="py-4 text-right align-baseline sm:whitespace-nowrap sm:text-xl lg:py-5">
              <span className="whitespace-nowrap">{formatTime(session.start)} –</span>{" "}
              <span className="whitespace-nowrap">{formatTime(session.end)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

SessionTable.propTypes = {
  caption: PropTypes.string.isRequired,
  sessions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      note: PropTypes.string,
      focus: PropTypes.string,
      coach: PropTypes.string,
      ages: PropTypes.shape({
        min: PropTypes.number.isRequired,
        max: PropTypes.number.isRequired,
      }).isRequired,
      start: PropTypes.string.isRequired,
      end: PropTypes.string.isRequired,
    }),
  ).isRequired,
  detailed: PropTypes.bool,
};
