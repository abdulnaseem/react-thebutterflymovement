import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { HiPause, HiPlay } from "react-icons/hi";
import Photo from "../../../components/common/Photo";
import { photos } from "../../../data/photos";
import { videos } from "../../../data/videos";

const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  navigator.connection?.saveData === true;

/**
 * The photograph is always there. The video fades in over it once it is really
 * playing, so the photograph is what people see while the video loads, if it
 * fails or is blocked, and if they prefer reduced motion.
 */
export default function HeroMedia({ isHeld }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  // What the visitor wants. Holding the video or scrolling away does not change
  // it, so the video carries on afterwards only if it was playing before.
  const [wantsVideo, setWantsVideo] = useState(() => !prefersStill());
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  // Starts looking after the page has loaded, so the video, which is only
  // fetched when it plays, never competes with the rest of the page.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsOnScreen(entry.isIntersecting),
    );
    const start = () => observer.observe(boxRef.current);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      observer.disconnect();
    };
  }, []);

  const shouldPlay = wantsVideo && isOnScreen && !isHeld;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!shouldPlay) {
      video.pause();
      return;
    }
    video.play().catch((error) => {
      // The browser does not allow autoplay, for example in Low Power Mode.
      if (error.name === "NotAllowedError") setWantsVideo(false);
    });
  }, [shouldPlay]);

  // Moves the crop at each cut. Older browsers keep the one set in the class.
  useEffect(() => {
    const video = videoRef.current;
    if (!video.requestVideoFrameCallback) return;
    let request;
    const onFrame = (now, { mediaTime }) => {
      const [, y] = videos.heroLoop.framing.findLast(
        ([from]) => from <= mediaTime + 0.01,
      );
      video.style.objectPosition = `50% ${y}%`;
      request = video.requestVideoFrameCallback(onFrame);
    };
    request = video.requestVideoFrameCallback(onFrame);
    return () => video.cancelVideoFrameCallback(request);
  }, []);

  const Icon = wantsVideo ? HiPause : HiPlay;

  return (
    <div
      ref={boxRef}
      className="tbm-on-dark relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto"
    >
      {/* Both fill this box, so their shapes never set the height. */}
      <div className="tbm-wing-cut absolute inset-0">
        <div aria-hidden={hasStarted && !hasFailed}>
          <Photo
            photo={photos.trainingEmbrace}
            sizes="(min-width: 1024px) 48vw, 100vw"
            priority
            className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
          />
        </div>
        {!hasFailed && (
          <video
            ref={videoRef}
            src={videos.heroLoop.src}
            aria-label={videos.heroLoop.description}
            aria-hidden={!hasStarted}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="none"
            onPlaying={() => setHasStarted(true)}
            onError={() => setHasFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-[50%_35%] motion-safe:transition-opacity motion-safe:duration-500 ${
              hasStarted ? "" : "opacity-0"
            }`}
          />
        )}
      </div>
      {!hasFailed && (
        <button
          type="button"
          aria-label={
            wantsVideo ? "Pause background video" : "Play background video"
          }
          onClick={() => setWantsVideo(!wantsVideo)}
          className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-ink/80 text-white hover:bg-ink focus-visible:-outline-offset-4 lg:bottom-4 lg:right-4"
        >
          <Icon aria-hidden="true" className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}

HeroMedia.propTypes = {
  /** Keeps the video paused, for example while another one is open. */
  isHeld: PropTypes.bool.isRequired,
};
