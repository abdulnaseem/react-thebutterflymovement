import PropTypes from "prop-types";

/** The page's main heading with its introduction alongside. */
export default function PageHeader({ title, children }) {
  return (
    <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-12">
      <h1 className="tbm-display lg:col-span-7">{title}</h1>
      <p className="tbm-lead max-w-[36rem] lg:col-span-5">{children}</p>
    </div>
  );
}

PageHeader.propTypes = {
  title: PropTypes.node.isRequired,
  children: PropTypes.node.isRequired,
};
