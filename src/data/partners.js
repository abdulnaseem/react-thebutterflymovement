import MovingMoiLogo from "../assets/images/moving-moi-logo.jpeg";
import OsmaniLogo from "../assets/images/osmani.jpg";
import MosqueLogo from "../assets/images/thm.png";
import YouthLeagueLogo from "../assets/images/thyl.png";

/**
 * `displayHeight` is the height of the whole image file. The files have
 * different margins around the artwork, so these values differ in order to
 * make the artwork itself look the same size. Width always follows the
 * original proportions.
 */
export const partners = [
  {
    id: "moving-moi",
    name: "Moving Moi",
    // As wide as the plate, which trims only plain orange above and below.
    logo: {
      src: MovingMoiLogo,
      width: 2041,
      height: 2041,
      displayHeight: "8rem",
    },
    description:
      "Moving Moi has supported The Butterfly Movement through funding and equipment, helping us deliver our programmes and create meaningful opportunities for young people in the local community.",
    video: {
      src: "/videos/moving-moi-collaboration.mp4",
      width: 720,
      height: 1280,
    },
  },
  {
    id: "osmani-trust",
    name: "Osmani Trust",
    logo: {
      src: OsmaniLogo,
      width: 912,
      height: 684,
      displayHeight: "4.375rem",
    },
    description:
      "Osmani Trust provides the venue for our weekly Brawlers Boxing sessions, giving young people a safe and accessible place to train, learn and grow.",
  },
  {
    id: "tower-hamlets-mosque",
    name: "Tower Hamlets Mosque",
    // The lettering in this logo is white, so it must sit on a dark plate.
    logo: {
      src: MosqueLogo,
      width: 448,
      height: 181,
      displayHeight: "4.375rem",
      onDark: true,
    },
    description:
      "Tower Hamlets Mosque supports our outreach by advertising our programmes within the local community, helping families discover opportunities through The Butterfly Movement.",
  },
  {
    id: "tower-hamlets-youth-league",
    name: "Tower Hamlets Youth League",
    logo: {
      src: YouthLeagueLogo,
      width: 740,
      height: 740,
      displayHeight: "4.875rem",
    },
    description:
      "Tower Hamlets Youth League partnered with The Butterfly Movement to deliver community Boxing and Grappling workshops, creating positive experiences for young people across the borough.",
  },
];
