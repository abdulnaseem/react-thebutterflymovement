import SEO from "../../components/SEO";
import ButtonLink from "../../components/common/ButtonLink";
import FactList from "../../components/common/FactList";
import Photo from "../../components/common/Photo";
import TextLink from "../../components/common/TextLink";
import Gallery from "../../components/gallery/Gallery";
import GalleryLink from "../../components/gallery/GalleryLink";
import GalleryPage from "../../components/gallery/GalleryPage";
import Container from "../../components/layout/Container";
import Section from "../../components/layout/Section";
import {
  amirAlBaziGallery,
  grapplingGallery,
  ufcWorkshopGallery,
} from "../../data/galleries";
import { photos } from "../../data/photos";
import { getProgramme } from "../../data/programmes";
import { site } from "../../data/site";

const programme = getProgramme("grappling");
const galleries = [grapplingGallery, ufcWorkshopGallery, amirAlBaziGallery];
const jakeHadleyPost =
  "https://www.instagram.com/p/CpyXkxXtzB-/?igsh=NjB6M3puODJveG82&img_index=1";

const benefits = [
  "Confidence through control",
  "Practical self-defence",
  "Problem-solving under pressure",
  "Discipline and respect",
  "Fitness, balance and coordination",
  "Community on and off the mats",
];

const guests = [
  { label: "UFC athlete", value: "Arnold Allen" },
  { label: "Artist and entrepreneur", value: "Tinie Tempah" },
  { label: "UFC athlete", value: "Paddy Pimblett" },
];

const workshopFacts = [
  { label: "Audience", value: "Youth and community" },
  { label: "Focus", value: "Discipline" },
  { label: "Location", value: "Shadwell, Tower Hamlets" },
];

const workshopHighlights = [
  "UFC-inspired workshop experience",
  "Special guest feature with Paddy Pimblett and Arnold Allen",
  "Community engagement with Tinie Tempah",
  "Motivation, discipline and positive role models",
];

export default function Grappling() {
  return (
    <GalleryPage basePath={programme.path} galleries={galleries}>
      <SEO
        title="Brazilian Jiu Jitsu in Tower Hamlets | Grappling | The Butterfly Movement"
        description="Learn Brazilian Jiu Jitsu and Grappling with The Butterfly Movement in Tower Hamlets. Community-led training for children, young people and adults featuring workshops with UFC athletes and experienced BJJ coaches."
        path="/grappling"
        image="/logo.png"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Container className="pt-9 lg:pt-12">
          <p className="font-medium text-ink-soft">{site.name} presents</p>
          <h1 className="tbm-title-grappling mt-3 lg:mt-4">{programme.name}</h1>
        </Container>

        <Photo
          photo={photos.grapplingTeamWide}
          sizes="(min-width: 640px) 100vw, 180vw"
          priority
          className="tbm-wing-cut mt-7 aspect-[3/2] max-h-[40rem] w-full object-cover object-[50%_15%] sm:aspect-[1600/550] lg:mt-9"
        />

        <Container className="pb-12 pt-8 sm:pb-14 lg:pb-20 lg:pt-12">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
            <p className="text-xl font-semibold leading-snug lg:col-span-5 lg:text-2xl">
              Brazilian Jiu Jitsu
              <br />
              Grappling
              <br />
              Community
            </p>
            <div className="lg:col-span-7">
              <p className="tbm-lead max-w-[42rem]">
                Grappling was founded as an independent project within The
                Butterfly Movement, creating a dedicated space for Brazilian Jiu
                Jitsu and grappling arts rooted in community, discipline and
                respect.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink to={`${programme.path}#ufc-workshop`}>
                  UFC workshop
                </ButtonLink>
                <TextLink to="/contact">Enquire about workshops</TextLink>
              </div>
            </div>
          </div>
        </Container>

        <Section labelledBy="about-heading" tone="paper">
          <div className="grid items-center gap-x-16 gap-y-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Photo
              photo={photos.grapplingGuard}
              sizes="(min-width: 1344px) 490px, (min-width: 768px) 40vw, 100vw"
              className="aspect-square w-full object-cover md:aspect-[4/5]"
            />
            <div>
              <h2 id="about-heading" className="tbm-heading tbm-voice-grappling">
                Control. Confidence. Community.
              </h2>
              <div className="tbm-prose mt-5 max-w-[40rem] space-y-4">
                <p>
                  Grappling introduces young people and adults to Brazilian Jiu
                  Jitsu, wrestling and submission grappling in a welcoming,
                  structured and supportive environment.
                </p>
                <p>
                  Unlike striking arts, grappling teaches control, patience,
                  leverage and problem-solving. Every position becomes a puzzle,
                  helping students develop resilience, confidence and composure
                  under pressure.
                </p>
                <p>
                  A dedicated space for learning, growth and connection on the
                  mats.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section labelledBy="benefits-heading">
          <h2 id="benefits-heading" className="tbm-heading tbm-voice-grappling">
            More than technique
          </h2>
          <p className="tbm-prose mt-4 max-w-[42rem]">
            Grappling builds physical confidence, emotional resilience and
            respect for others through safe, progressive training.
          </p>
          <ul className="mt-8 grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-y-9">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="border-t-4 border-mat pt-3 text-xl font-semibold leading-snug"
              >
                {benefit}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="ufc-workshop" labelledBy="workshop-heading" tone="mat">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <Photo
              photo={photos.workshopGuests}
              sizes="(min-width: 1344px) 710px, (min-width: 1024px) 54vw, 100vw"
              className="w-full self-start lg:col-span-7"
            />
            <div className="lg:col-span-5">
              <h2 id="workshop-heading" className="tbm-heading tbm-voice-grappling">
                UFC community workshop
              </h2>
              <p className="tbm-prose mt-4">
                A dedicated workshop celebrating grappling, motivation and
                community engagement, featuring Arnold Allen, Tinie Tempah and
                Paddy Pimblett.
              </p>
              <dl className="mt-6 border-b border-white/30">
                {guests.map((guest) => (
                  <div
                    key={guest.value}
                    className="flex flex-row-reverse items-baseline justify-between gap-4 border-t border-white/30 py-3"
                  >
                    <dt>{guest.label}</dt>
                    <dd className="text-xl font-semibold">{guest.value}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink to="/contact" className="mt-7">
                Enquire about workshops
              </ButtonLink>
            </div>
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-6 lg:mt-12 lg:grid-cols-12">
            <ul className="list-disc space-y-1.5 pl-5 lg:col-span-7">
              {workshopHighlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <FactList
              facts={workshopFacts}
              className="[&_dt]:!text-white/80 lg:col-span-5"
            />
          </div>

          <h3 className="tbm-subheading tbm-voice-grappling mt-12 lg:mt-14">Workshop gallery</h3>
          <p className="tbm-prose mt-3 max-w-[46rem]">
            Highlights from our UFC Community Workshop featuring Arnold Allen,
            Paddy Pimblett and Tinie Tempah alongside young people from the local
            community.
          </p>
          <div className="mt-6">
            <Gallery
              photos={ufcWorkshopGallery}
              basePath={programme.path}
              label="UFC community workshop photographs"
              initialCount={8}
            />
          </div>
        </Section>

        <Section labelledBy="seminar-heading">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="seminar-heading" className="tbm-heading tbm-voice-grappling">
                UFC flyweight Amir Al Bazi
              </h2>
              <p className="mt-2 font-medium text-olive">Guest seminar</p>
            </div>
            <p className="tbm-prose max-w-[42rem] lg:col-span-7">
              Our Grappling programme welcomed UFC flyweight contender{" "}
              <strong>Amir Al Bazi</strong> for an exclusive Brazilian Jiu-Jitsu
              seminar, giving members the opportunity to train with one of the
              world’s elite mixed martial artists and gain insight into
              high-level professional preparation.
            </p>
          </div>
          <ul
            aria-label="Amir Al Bazi seminar photographs"
            className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-[3fr_5.333fr_3fr]"
          >
            {amirAlBaziGallery.map((photo) => (
              <li
                key={photo.id}
                className={
                  photo.width > photo.height
                    ? "max-sm:order-first max-sm:col-span-2"
                    : ""
                }
              >
                <GalleryLink
                  basePath={programme.path}
                  photo={photo}
                  sizes={
                    photo.width > photo.height
                      ? "(min-width: 1344px) 585px, (min-width: 640px) 46vw, 100vw"
                      : "(min-width: 1344px) 330px, (min-width: 640px) 26vw, 50vw"
                  }
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section labelledBy="athletes-heading" tone="paper">
          <div className="grid items-center gap-x-16 gap-y-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h2 id="athletes-heading" className="tbm-heading tbm-voice-grappling">
                UFC athletes train with us
              </h2>
              <p className="tbm-prose mt-5 max-w-[40rem]">
                Grappling has welcomed elite martial artists including UFC
                flyweight Jake Hadley ahead of UFC London. Working alongside
                legendary Brazilian Jiu-Jitsu coach Bradley Hill, these sessions
                demonstrate the high technical standards and professional
                training environment available within our community.
              </p>
              <p className="tbm-link-row mt-6">
                <TextLink
                  to={jakeHadleyPost}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Instagram post
                  <span className="sr-only"> (opens in a new tab)</span>
                </TextLink>
              </p>
            </div>
            <figure className="md:order-first">
              <Photo
                photo={photos.jakeHadley}
                sizes="(min-width: 1344px) 490px, (min-width: 768px) 40vw, 100vw"
                className="w-full"
              />
              <figcaption className="mt-2 text-[0.9375rem] text-ink-soft">
                Jake Hadley, training alongside Coach Bradley Hill at Grappling
                before UFC London.
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section id="gallery" labelledBy="gallery-heading">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 id="gallery-heading" className="tbm-heading tbm-voice-grappling lg:col-span-7">
              Inside {programme.name}
            </h2>
            <p className="tbm-prose max-w-[36rem] lg:col-span-5">
              Moments from the mats – drilling, rolling, learning and building
              community through grappling.
            </p>
          </div>
          <div className="mt-8">
            <Gallery
              photos={grapplingGallery}
              basePath={programme.path}
              label={`${programme.name} photographs`}
            />
          </div>
        </Section>
      </main>
    </GalleryPage>
  );
}
