import embrace640 from "../assets/images/web/training-embrace-640.webp";
import embrace900 from "../assets/images/web/training-embrace-900.webp";
import embrace1160 from "../assets/images/web/training-embrace-1160.webp";
import gloves480 from "../assets/images/web/boxing-gloves-480.webp";
import gloves790 from "../assets/images/web/boxing-gloves-790.webp";
import grappling480 from "../assets/images/web/grappling-training-480.webp";
import grappling760 from "../assets/images/web/grappling-training-760.webp";
import grappling1080 from "../assets/images/web/grappling-training-1080.webp";
import hannan480 from "../assets/images/web/abdul-hannan-480.webp";
import hannan760 from "../assets/images/web/abdul-hannan-760.webp";
import hannan1080 from "../assets/images/web/abdul-hannan-1080.webp";
import glovesWide760 from "../assets/images/web/boxing-gloves-wide-760.webp";
import glovesWide1424 from "../assets/images/web/boxing-gloves-wide-1424.webp";
import teamWide900 from "../assets/images/web/grappling-team-wide-900.webp";
import teamWide1600 from "../assets/images/web/grappling-team-wide-1600.webp";
import guard480 from "../assets/images/web/grappling-guard-480.webp";
import guard760 from "../assets/images/web/grappling-guard-760.webp";
import guard1000 from "../assets/images/web/grappling-guard-1000.webp";
import guests640 from "../assets/images/web/workshop-guests-640.webp";
import guests1080 from "../assets/images/web/workshop-guests-1080.webp";
import guests1600 from "../assets/images/web/workshop-guests-1600.webp";
import hadley480 from "../assets/images/web/jake-hadley-480.webp";
import hadley900 from "../assets/images/web/jake-hadley-900.webp";
import steel596 from "../assets/images/web/steel-warrior-596.webp";
import awards480 from "../assets/images/web/business-awards-480.webp";
import awards900 from "../assets/images/web/business-awards-900.webp";
import butterfly640 from "../assets/images/web/butterfly-640.webp";
import butterfly960 from "../assets/images/web/butterfly-960.webp";
import butterfly1328 from "../assets/images/web/butterfly-1328.webp";
import ali480 from "../assets/images/web/muhammad-ali-480.webp";
import ali943 from "../assets/images/web/muhammad-ali-943.webp";
import butterflyGuard480 from "../assets/images/web/butterfly-guard-480.webp";
import butterflyGuard704 from "../assets/images/web/butterfly-guard-704.webp";
import turtles240 from "../assets/images/web/class-turtles-240.webp";
import turtles480 from "../assets/images/web/class-turtles-480.webp";
import cubs240 from "../assets/images/web/class-cubs-240.webp";
import cubs480 from "../assets/images/web/class-cubs-480.webp";
import tigers240 from "../assets/images/web/class-tigers-240.webp";
import tigers480 from "../assets/images/web/class-tigers-480.webp";

/**
 * Web-sized photographs. Check docs/image-register.md before adding one:
 * it records consent and usage-rights questions for every image.
 */
export const photos = {
  trainingEmbrace: {
    alt: "Two training partners laugh and embrace on the mats while a third looks on smiling",
    width: 1160,
    height: 1215,
    sources: { 640: embrace640, 900: embrace900, 1160: embrace1160 },
  },
  boxingGloves: {
    alt: "A boxer in a black top presses a pair of red gloves together",
    width: 790,
    height: 814,
    sources: { 480: gloves480, 790: gloves790 },
  },
  grapplingTraining: {
    alt: "Two men in gis practise a guard position on the mats",
    width: 1080,
    height: 1350,
    sources: { 480: grappling480, 760: grappling760, 1080: grappling1080 },
  },
  abdulHannan: {
    alt: "Abdul Hannan in a black gi and purple belt, looking to one side",
    width: 1080,
    height: 1440,
    sources: { 480: hannan480, 760: hannan760, 1080: hannan1080 },
  },
  boxingGlovesWide: {
    alt: "A pair of red boxing gloves pressed together",
    width: 1424,
    height: 456,
    sources: { 760: glovesWide760, 1424: glovesWide1424 },
  },
  grapplingTeamWide: {
    alt: "Eleven people in blue, black and white gis stand on the mats with folded arms",
    width: 1600,
    height: 550,
    sources: { 900: teamWide900, 1600: teamWide1600 },
  },
  grapplingGuard: {
    alt: "Two training partners in blue and white gis work from the guard",
    width: 1000,
    height: 1250,
    sources: { 480: guard480, 760: guard760, 1000: guard1000 },
  },
  workshopGuests: {
    alt: "Arnold Allen, Tinie Tempah and Paddy Pimblett, arm in arm in matching UFC BJJ T-shirts",
    width: 1600,
    height: 1101,
    sources: { 640: guests640, 1080: guests1080, 1600: guests1600 },
  },
  jakeHadley: {
    alt: "Jake Hadley and two others stand on the mats with raised fists",
    width: 900,
    height: 900,
    sources: { 480: hadley480, 900: hadley900 },
  },
  steelWarrior: {
    alt: "Five people pose at an event, four of them wearing Steel Warriors polo shirts",
    width: 596,
    height: 596,
    sources: { 596: steel596 },
  },
  businessAwards: {
    alt: "Three men in dinner suits at the English Asian Business Awards",
    width: 900,
    height: 900,
    sources: { 480: awards480, 900: awards900 },
  },
  butterfly: {
    alt: "A black and cream butterfly feeding on an orange flower",
    width: 1328,
    height: 1045,
    sources: { 640: butterfly640, 960: butterfly960, 1328: butterfly1328 },
  },
  muhammadAli: {
    alt: "Muhammad Ali in the ring, his right arm flexed across his chest",
    width: 943,
    height: 720,
    sources: { 480: ali480, 943: ali943 },
  },
  butterflyGuard: {
    alt: "A grappler on the mat holds an opponent off with both feet hooked inside their thighs",
    width: 704,
    height: 563,
    sources: { 480: butterflyGuard480, 704: butterflyGuard704 },
  },
  classTurtles: {
    alt: "A coach crouches with training pads beside young children in boxing gloves",
    width: 480,
    height: 640,
    sources: { 240: turtles240, 480: turtles480 },
  },
  classCubs: {
    alt: "A coach, seen from behind, leads a circle of children in boxing gloves",
    width: 480,
    height: 640,
    sources: { 240: cubs240, 480: cubs480 },
  },
  classTigers: {
    alt: "A teenager punches pads held by a coach",
    width: 480,
    height: 640,
    sources: { 240: tigers240, 480: tigers480 },
  },
};
