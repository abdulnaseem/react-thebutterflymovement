import PropTypes from "prop-types";
import { Link } from "react-router-dom";

/** Uses the router for internal paths and a plain anchor for everything else. */
export default function AppLink({ to, children, ...rest }) {
  if (to.startsWith("/")) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}

AppLink.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
