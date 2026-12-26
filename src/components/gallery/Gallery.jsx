import { useId, useRef, useState } from "react";
import PropTypes from "prop-types";
import GalleryLink from "./GalleryLink";

/**
 * Photographs in rows of equal height, each keeping its own proportions.
 * Set `initialCount` to hold the rest back behind a "Show all" button.
 */
export default function Gallery({ photos, basePath, label, initialCount }) {
  const listId = useId();
  const listRef = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const shortened = initialCount < photos.length && !showAll;
  const visible = shortened ? photos.slice(0, initialCount) : photos;

  const revealAll = () => {
    setShowAll(true);
    // The button disappears, so move focus to the first new photograph.
    requestAnimationFrame(() =>
      listRef.current?.children[initialCount]
        ?.querySelector("a")
        .focus({ preventScroll: true }),
    );
  };

  return (
    <>
      <ul id={listId} ref={listRef} aria-label={label} className="tbm-gallery">
        {visible.map((photo) => (
          <li key={photo.id} style={{ "--ratio": photo.width / photo.height }}>
            <GalleryLink
              basePath={basePath}
              photo={photo}
              sizes="(min-width: 1024px) 330px, 50vw"
            />
          </li>
        ))}
      </ul>
      {shortened && (
        <button
          type="button"
          aria-controls={listId}
          onClick={revealAll}
          className="tbm-button tbm-button-quiet mt-6"
        >
          Show all {photos.length} photographs
        </button>
      )}
    </>
  );
}

Gallery.propTypes = {
  photos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
    }),
  ).isRequired,
  basePath: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  initialCount: PropTypes.number,
};
