import PropTypes from "prop-types";
import Container from "./Container";

const tones = {
  white: "bg-white",
  paper: "bg-paper",
  forest: "tbm-on-dark bg-forest text-white",
  ink: "tbm-on-dark bg-ink text-white",
  mat: "tbm-on-dark bg-mat text-white",
};

/** A full-width page band, labelled by its own heading. */
export default function Section({
  id,
  labelledBy,
  tone = "white",
  className = "",
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-[var(--tbm-header-height)] py-12 sm:py-14 lg:py-20 ${tones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

Section.propTypes = {
  id: PropTypes.string,
  labelledBy: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(Object.keys(tones)),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
