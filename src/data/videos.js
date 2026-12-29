/**
 * Videos in public/videos. Partner videos are listed in partners.js.
 * Check docs/image-register.md before adding one.
 */
export const videos = {
  // Silent and short, for the box beside the homepage introduction.
  heroLoop: {
    src: "/videos/tbm-hero-loop.mp4",
    description:
      "Coaches and young people box, skip and exercise together in a sports hall",
    // The video is upright but its box is wide, so only part of the height
    // shows. Each scene starts at a time in seconds and says which part to show,
    // from 0 (top) to 100 (bottom), to keep faces in view. These belong to this
    // clip: if it is replaced, set new ones or leave a single [0, 35].
    framing: [
      [0, 65],
      [1.033, 40],
      [2.233, 27],
      [3, 62],
      [3.867, 68],
      [4.533, 42],
      [5.567, 36],
      [6.467, 38],
      [7.5, 4],
      [8.133, 30],
      [8.767, 40],
      [10.033, 40],
      [11.167, 48],
      [11.9, 55],
    ],
  },
  promotional: {
    src: "/videos/tbm-promotional-video.mp4",
    width: 1080,
    height: 1920,
  },
};
