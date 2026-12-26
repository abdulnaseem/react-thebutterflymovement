import PropTypes from "prop-types";

/** Label and value pairs, such as a fee or a venue. */
export default function FactList({ facts, className = "" }) {
  return (
    <dl className={`grid gap-x-12 gap-y-5 sm:grid-cols-2 ${className}`}>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-ink-soft">{fact.label}</dt>
          <dd>
            <span className="font-semibold">{fact.value}</span>
            {fact.detail && <span className="block">{fact.detail}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

FactList.propTypes = {
  facts: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      detail: PropTypes.string,
    }),
  ).isRequired,
  className: PropTypes.string,
};
