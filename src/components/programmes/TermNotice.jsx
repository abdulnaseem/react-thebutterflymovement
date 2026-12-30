import PropTypes from "prop-types";
import { getTermAnnouncement } from "../../utils/term";

/** The latest on a term. The wording follows today's date. */
export default function TermNotice({ term }) {
  return (
    <p className="mt-5 max-w-[34rem] text-pretty border-l-4 border-olive pl-4 font-medium">
      {getTermAnnouncement(term)}
    </p>
  );
}

TermNotice.propTypes = {
  term: PropTypes.shape({
    name: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    endDate: PropTypes.string.isRequired,
  }).isRequired,
};
