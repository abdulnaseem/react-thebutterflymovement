import PropTypes from "prop-types";

/**
 * A labelled text box with an optional hint and error. Pass `rows` for a
 * longer, multi-line box. `name` is also used as the id.
 */
export default function FormField({ name, label, hint, error, rows, ...rest }) {
  const Control = rows ? "textarea" : "input";
  const hintId = hint && `${name}-hint`;
  const errorId = error && `${name}-error`;

  return (
    <div>
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-ink-soft">
          {hint}
        </p>
      )}
      <Control
        id={name}
        name={name}
        rows={rows}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className="tbm-field mt-1.5"
        {...rest}
      />
      {error && (
        <p id={errorId} className="tbm-error mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}

FormField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  hint: PropTypes.string,
  error: PropTypes.string,
  rows: PropTypes.number,
};
