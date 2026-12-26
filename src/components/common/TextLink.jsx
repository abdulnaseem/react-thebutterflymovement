import PropTypes from "prop-types";
import AppLink from "./AppLink";

export default function TextLink({ className = "", ...rest }) {
  return <AppLink className={`tbm-link ${className}`} {...rest} />;
}

TextLink.propTypes = {
  className: PropTypes.string,
};
