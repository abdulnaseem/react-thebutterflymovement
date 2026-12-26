import PropTypes from "prop-types";

/**
 * Responsive photograph from src/data/photos.js.
 * `sizes` tells the browser how wide the image is displayed.
 * Use `priority` only for the first image on a page.
 */
export default function Photo({ photo, sizes, priority = false, className = "" }) {
  const widths = Object.keys(photo.sources);

  return (
    <img
      src={photo.sources[widths[widths.length - 1]]}
      srcSet={widths
        .map((width) => `${photo.sources[width]} ${width}w`)
        .join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      // React 18 only passes this attribute through in lower case.
      {...(priority ? { fetchpriority: "high" } : {})}
      className={className}
    />
  );
}

Photo.propTypes = {
  photo: PropTypes.shape({
    alt: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
    sources: PropTypes.objectOf(PropTypes.string).isRequired,
  }).isRequired,
  sizes: PropTypes.string.isRequired,
  priority: PropTypes.bool,
  className: PropTypes.string,
};
