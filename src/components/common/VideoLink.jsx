import { useState } from "react";
import PropTypes from "prop-types";
import { HiPlay } from "react-icons/hi";
import VideoDialog from "./VideoDialog";

/** Looks like a text link. The video is not fetched until someone plays it. */
export default function VideoLink({ video, label, children, className = "" }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => {
          // Safari does not focus a clicked button, and focus returns here.
          event.currentTarget.focus();
          setIsOpen(true);
        }}
        className={`tbm-link inline-flex items-center gap-1.5 ${className}`}
      >
        <HiPlay aria-hidden="true" className="h-5 w-5 shrink-0" />
        {children}
      </button>
      {isOpen && (
        <VideoDialog video={video} label={label} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}

VideoLink.propTypes = {
  video: VideoDialog.propTypes.video,
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
