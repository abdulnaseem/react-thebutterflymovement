import PropTypes from "prop-types";
import AppLink from "./AppLink";

export default function ButtonLink({ className = "", ...rest }) {
  return <AppLink className={`tbm-button ${className}`} {...rest} />;
}

ButtonLink.propTypes = {
  className: PropTypes.string,
};
