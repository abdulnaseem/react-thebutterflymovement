import { useLayoutEffect, useRef } from "react";
import PropTypes from "prop-types";
import { HiChevronLeft, HiChevronRight, HiOutlineX } from "react-icons/hi";
import { useSwipeable } from "react-swipeable";

const buttonClass =
  "inline-flex min-h-12 min-w-12 items-center justify-center gap-2 px-3 font-semibold hover:underline underline-offset-4";

/**
 * One photograph over the page. The browser's own <dialog> keeps focus inside,
 * closes on Escape and returns focus to the thumbnail afterwards.
 */
export default function Lightbox({ photos, index, onShow, onClose }) {
  const dialogRef = useRef(null);
  const photo = photos[index];
  const widths = Object.keys(photo.sources);

  const showPrevious = () =>
    onShow(photos[(index - 1 + photos.length) % photos.length]);
  const showNext = () => onShow(photos[(index + 1) % photos.length]);

  // A layout effect, so the dialog closes while it is still in the page.
  // Otherwise the browser cannot hand focus back.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const { overflow } = document.body.style;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      dialog.close();
    };
  }, []);

  const swipe = useSwipeable({
    onSwipedLeft: showNext,
    onSwipedRight: showPrevious,
    preventScrollOnSwipe: true,
  });

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photograph viewer"
      onKeyDown={onKeyDown}
      // Escape closes the dialog itself; this keeps the address in step.
      onClose={() => {
        if (dialogRef.current && !dialogRef.current.open) onClose();
      }}
      className="tbm-site tbm-lightbox"
    >
      <div className="flex items-center justify-between px-2 sm:px-4">
        <p aria-live="polite" className="px-3">
          <span className="sr-only">Photograph </span>
          {index + 1} of {photos.length}
        </p>
        <button type="button" onClick={onClose} className={buttonClass}>
          Close
          <HiOutlineX aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>

      <div
        {...swipe}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        className="flex min-h-0 items-center justify-center px-4 sm:px-8"
      >
        <img
          key={photo.id}
          src={photo.sources[widths[widths.length - 1]]}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="h-auto max-h-full w-auto max-w-full object-contain"
        />
      </div>

      <div className="flex items-center justify-center gap-6">
        <button type="button" onClick={showPrevious} className={buttonClass}>
          <HiChevronLeft aria-hidden="true" className="h-6 w-6" />
          Previous
        </button>
        <button type="button" onClick={showNext} className={buttonClass}>
          Next
          <HiChevronRight aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
    </dialog>
  );
}

Lightbox.propTypes = {
  photos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
      sources: PropTypes.objectOf(PropTypes.string).isRequired,
    }),
  ).isRequired,
  index: PropTypes.number.isRequired,
  onShow: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};
