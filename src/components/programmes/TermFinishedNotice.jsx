import PropTypes from "prop-types";

/** Shown between the last day of one term and the details of the next. */
export default function TermFinishedNotice({ term }) {
  return (
    <p className="mt-5 max-w-[34rem] border-l-4 border-olive pl-4 font-medium">
      {term.name} has now finished. Please get in touch for details of the next
      term.
    </p>
  );
}

TermFinishedNotice.propTypes = {
  term: PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
};
