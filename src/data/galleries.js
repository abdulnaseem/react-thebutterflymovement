/**
 * Photographs in the programme galleries, in display order.
 *
 * photo(id, file, width, height, description)
 *   id            the last part of its address, such as /grappling/3. Changing
 *                 one breaks links that people have already shared.
 *   file          the name in assets/images/web/gallery, without size or type
 *   width/height  of the larger copy
 *   description   read out by screen readers
 *
 * Check docs/image-register.md before adding a photograph.
 */
const files = import.meta.glob("../assets/images/web/gallery/*.webp", {
  eager: true,
  import: "default",
});

const photo = (id, file, width, height, alt) => ({
  id,
  alt,
  width,
  height,
  sources: Object.fromEntries(
    [480, width].map((size) => [
      size,
      files[`../assets/images/web/gallery/${file}-${size}.webp`],
    ]),
  ),
});

export const brawlersGallery = [
  photo("0", "bb-awards", 1024, 1024, "Three men in dinner suits at the English Asian Business Awards"),
  photo("1", "bb-team", 899, 544, "A Brawlers Boxing team in matching kit on outdoor steps, one of them holding a championship belt"),
  photo("2", "bb-pads", 900, 600, "A coach holds pads for a boxer wearing a blue headguard"),
  photo("3", "bb-guard", 1024, 683, "A boxer keeps a high guard beside a heavy bag, in black and white"),
  photo("4", "bb-heavy-bag", 1024, 683, "A young boxer lands a punch on a heavy bag, in black and white"),
  photo("5", "bb-bags", 640, 427, "Boxers work on the hanging bags, in black and white"),
  photo("6", "bb-workshop-2", 816, 612, "A group pose with fists raised, holding up boxing tutor booklets"),
  photo("7", "bb-workshop-1", 816, 612, "Young men stand beside tables of food and drink at an indoor workshop"),
  photo("8", "bb-workshop-3", 816, 612, "A group work around tables at an indoor workshop"),
];

export const grapplingGallery = [
  photo("0", "grappling-line-up", 1200, 903, "Eleven people in gis stand in a V shape on the mats with folded arms"),
  photo("1", "grappling-group", 1200, 800, "A large group in gis pose together after training"),
  photo("2", "grappling-medals", 1200, 560, "A team wearing medals gather around a competition podium"),
  photo("3", "grappling-guard", 800, 1200, "Two training partners in blue and white gis work from the guard"),
  photo("4", "grappling-hold", 960, 1200, "Two training partners grip closely in a hold on the mats"),
  photo("5", "grappling-pair", 960, 1200, "Two men in gis practise a guard position on the mats"),
  photo("6", "grappling-belt", 800, 1200, "A man in a blue gi handles the end of another person’s belt"),
  photo("7", "grappling-event", 900, 1200, "Two men in front of a backdrop for “An Evening with Khabib Nurmagomedov”"),
  photo("8", "grappling-class", 900, 1200, "A grappling class in gis pose in rows on the mats"),
];

export const ufcWorkshopGallery = [
  photo("ufc-workshop-1", "ufc-workshop-1", 1200, 810, "Workshop guests, coaches and young people pose together on the mats"),
  photo("ufc-workshop-2", "ufc-workshop-2", 1200, 806, "A guest gives advice while two young people practise a hold"),
  photo("ufc-workshop-3", "ufc-workshop-3", 1200, 827, "A guest and a boy pose for a phone photograph"),
  photo("ufc-workshop-4", "ufc-workshop-4", 1200, 816, "Three guests watch from the wall as a hold is demonstrated"),
  photo("ufc-workshop-5", "ufc-workshop-5", 1200, 789, "Young people and coaches sit in a circle on the mats"),
  photo("ufc-workshop-6", "ufc-workshop-6", 1200, 833, "Two guests laugh together at the side of the mats"),
  photo("ufc-workshop-7", "ufc-workshop-7", 1200, 801, "A coach and a guest talk, sitting against the wall"),
  photo("ufc-workshop-8", "ufc-workshop-8", 1200, 767, "A guest watches closely as two young people practise"),
  photo("ufc-workshop-9", "ufc-workshop-9", 1200, 788, "A guest sits on the mats and speaks to the group"),
  photo("ufc-workshop-10", "ufc-workshop-10", 1200, 824, "A guest leans in to guide two young people through a hold"),
  photo("ufc-workshop-11", "ufc-workshop-11", 1200, 810, "Three guests share a joke at the side of the mats"),
  photo("ufc-workshop-12", "ufc-workshop-12", 1200, 787, "Three guests and a coach stand arm in arm"),
  photo("ufc-workshop-13", "ufc-workshop-13", 1200, 801, "The group sit around the edge of the mats to watch a demonstration"),
  photo("ufc-workshop-14", "ufc-workshop-14", 1200, 797, "A guest poses for a phone photograph with two young people"),
  photo("ufc-workshop-15", "ufc-workshop-15", 1200, 785, "A guest demonstrates a position on the mats while a young person watches"),
  photo("ufc-workshop-16", "ufc-workshop-16", 1200, 792, "A guest stands and watches two young people practise"),
  photo("ufc-workshop-17", "ufc-workshop-17", 1200, 788, "Two young people practise a guard position during the workshop"),
  photo("ufc-workshop-18", "ufc-workshop-18", 1200, 800, "A guest kneels for a phone photograph with a boy"),
  photo("ufc-workshop-19", "ufc-workshop-19", 1200, 795, "A young person watches a guest and a coach demonstrate a hold"),
  photo("ufc-workshop-20", "ufc-workshop-20", 1200, 788, "A guest talks to young people sitting around the mats"),
  photo("ufc-workshop-21", "ufc-workshop-21", 1200, 800, "A guest coaches two young people through a hold"),
  photo("ufc-workshop-22", "ufc-workshop-22", 1200, 785, "Two young people wrestle in the centre of the mats as the group watch"),
  photo("ufc-workshop-23", "ufc-workshop-23", 1200, 803, "A guest reaches in to correct a hold"),
  photo("ufc-workshop-24", "ufc-workshop-24", 1200, 795, "A guest works from the top position with a young person"),
  photo("ufc-workshop-25", "ufc-workshop-25", 1200, 816, "A guest chats and laughs with a group of young people"),
  photo("ufc-workshop-26", "ufc-workshop-26", 1200, 807, "A guest and a boy smile for a phone photograph"),
];

export const amirAlBaziGallery = [
  photo("amir-al-bazi-1", "amir-al-bazi-1", 900, 1200, "Two men stand together, one holding a T-shirt printed with the name Amir Al Bazi"),
  photo("amir-al-bazi-2", "amir-al-bazi-2", 1200, 900, "A group sit around the mats and watch a technique being demonstrated"),
  photo("amir-al-bazi-3", "amir-al-bazi-3", 900, 1200, "Two men stand side by side on the mats after the seminar"),
];
