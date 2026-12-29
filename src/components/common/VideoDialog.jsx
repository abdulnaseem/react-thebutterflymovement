import { useLayoutEffect, useRef } from "react";
import PropTypes from "prop-types";
import { HiOutlineX } from "react-icons/hi";
import useModalDialog from "../../hooks/useModalDialog";

const isOutside = (event) => !event.target.closest("video, button");

export default function VideoDialog({ video, label, onClose }) {
  const dialogProps = useModalDialog(onClose);
  const videoRef = useRef(null);
  const pressedOutside = useRef(false);

  useLayoutEffect(() => {
    const player = videoRef.current;
    return () => player.pause();
  }, []);

  return (
    <dialog
      {...dialogProps}
      aria-label={label}
      // Only a press that starts outside counts, so dragging the timeline past
      // the edge of the video does not close it.
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event);
      }}
      onClick={(event) => {
        if (pressedOutside.current && isOutside(event)) onClose();
      }}
      className="tbm-site tbm-lightbox tbm-lightbox-video"
    >
      <div className="flex justify-end px-2 sm:px-4">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 px-3 font-semibold underline-offset-4 hover:underline"
        >
          Close
          <HiOutlineX aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
      <div className="flex min-h-0 items-center justify-center px-4 pb-2">
        <video
          ref={videoRef}
          src={video.src}
          width={video.width}
          height={video.height}
          controls
          playsInline
          preload="none"
          aria-label={label}
          className="bg-black"
          // As large as fits below the Close button, in its own proportions.
          style={{
            width: `min(100%, calc((100dvh - 5rem) * ${video.width / video.height}))`,
            height: "auto",
            aspectRatio: `${video.width} / ${video.height}`,
          }}
        />
      </div>
    </dialog>
  );
}

VideoDialog.propTypes = {
  video: PropTypes.shape({
    src: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
  }).isRequired,
  label: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};
