import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import Photo from "../common/Photo";

/** A thumbnail that opens its photograph at the photograph's own address. */
export default function GalleryLink({ basePath, photo, sizes, className = "" }) {
  return (
    <Link
      to={`${basePath}/${photo.id}`}
      state={{ keepScroll: true, openedFromPage: true }}
      className={`block bg-rule ${className}`}
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      <Photo photo={photo} sizes={sizes} className="h-full w-full object-cover" />
    </Link>
  );
}

GalleryLink.propTypes = {
  basePath: PropTypes.string.isRequired,
  photo: PropTypes.shape({
    id: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
  }).isRequired,
  sizes: PropTypes.string.isRequired,
  className: PropTypes.string,
};
