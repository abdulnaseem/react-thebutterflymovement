import PropTypes from "prop-types";
import TextLink from "./TextLink";

/** On narrow screens the address wraps after the @, not in the middle of a word. */
export default function EmailLink({ email, className = "" }) {
  const [name, domain] = email.split("@");

  return (
    <TextLink to={`mailto:${email}`} className={className}>
      {name}@<wbr />
      {domain}
    </TextLink>
  );
}

EmailLink.propTypes = {
  email: PropTypes.string.isRequired,
  className: PropTypes.string,
};
