import SEO from "../../components/SEO";
import ButtonLink from "../../components/common/ButtonLink";
import FactList from "../../components/common/FactList";
import Photo from "../../components/common/Photo";
import Gallery from "../../components/gallery/Gallery";
import GalleryPage from "../../components/gallery/GalleryPage";
import Container from "../../components/layout/Container";
import Section from "../../components/layout/Section";
import SessionTable from "../../components/programmes/SessionTable";
import TermDates from "../../components/programmes/TermDates";
import TermNotice from "../../components/programmes/TermNotice";
import TextLink from "../../components/common/TextLink";
import logo from "../../assets/images/web/brawlers-boxing-logo-360.webp";
import { brawlersGallery } from "../../data/galleries";
import { photos } from "../../data/photos";
import { getProgramme } from "../../data/programmes";
import { brawlersBoxing } from "../../data/sessions";
import { site } from "../../data/site";
import {
  formatAges,
  getAgeRange,
  getDatesAhead,
  getMainTerm,
  getRegistrationLink,
  getTermFacts,
  isTakingMembers,
} from "../../utils/term";

const programme = getProgramme("brawlers-boxing");
const { day, terms, venue, sessions, registration, firstSessionFree } =
  brawlersBoxing;
const ages = formatAges(getAgeRange(sessions));

const keyFacts = [
  { label: "Established", value: "2013" },
  { label: "Founded in", value: "Shadwell" },
  { label: "Ages", value: ages },
  ...(firstSessionFree ? [{ label: "First session", value: "Free trial" }] : []),
];

// Turtles faces are blurred in the photograph itself. There is no Girls Only
// photograph yet; add one here when there is.
const classPhotos = [
  { name: "Turtles", photo: photos.classTurtles },
  { name: "Cubs", photo: photos.classCubs },
  { name: "Tigers", photo: photos.classTigers },
];

const benefits = [
  "Confidence and self-belief",
  "Discipline and routine",
  "Fitness and coordination",
  "Positive role models",
  "Safe community environment",
  "Respect, teamwork and focus",
];

const campaignAims = [
  "Reducing knife crime",
  "Youth engagement",
  "Positive role models",
  "Community outreach",
];

export default function BrawlersBoxing() {
  const open = registration.status === "open";
  const term = getMainTerm(terms);
  const takingMembers = isTakingMembers(term, registration);
  const datesAhead = getDatesAhead(brawlersBoxing);
  const register = getRegistrationLink(registration, "Register now");

  return (
    <GalleryPage basePath={programme.path} galleries={[brawlersGallery]}>
      <SEO
        title="Brawlers Boxing | Youth Boxing Programme in Tower Hamlets"
        description="Brawlers Boxing is The Butterfly Movement's youth boxing programme for children aged 4 to 17, building confidence, discipline and fitness."
        path="/brawlers-boxing"
        image="/logo.png"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Container className="pb-12 pt-9 lg:pb-16 lg:pt-12">
          <div className="grid items-end gap-x-12 gap-y-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-6">
                <p className="font-medium text-ink-soft">
                  {site.name} presents
                </p>
                <img
                  src={logo}
                  alt="Brawlers Boxing logo"
                  width="360"
                  height="284"
                  className="h-auto w-24 shrink-0 lg:hidden"
                />
              </div>
              <h1 className="tbm-title-brawlers-boxing mt-3 uppercase">
                Brawlers <span className="block text-forest">Boxing</span>
              </h1>
              <p className="mt-5 text-xl font-semibold leading-snug lg:text-2xl">
                Building confidence. Building champions. Building futures.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img
                src={logo}
                alt="Brawlers Boxing logo"
                width="360"
                height="284"
                className="hidden h-auto w-44 lg:block"
              />
              <p className="tbm-lead max-w-[34rem] lg:mt-6">
                Structured youth boxing sessions based at {venue.name}, serving
                young people across Tower Hamlets and beyond through technical
                training, discipline and positive mentorship in a safe community
                environment.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink to={register.to}>{register.label}</ButtonLink>
                <TextLink to={`${programme.path}#classes`}>View classes</TextLink>
              </div>
            </div>
          </div>

          <Photo
            photo={photos.boxingGlovesWide}
            sizes="(min-width: 1344px) 1248px, 100vw"
            priority
            className="tbm-wing-cut mt-9 aspect-[5/3] w-full object-cover sm:aspect-[1424/456] lg:mt-10"
          />
          <FactList facts={keyFacts} className="mt-7 grid-cols-2 lg:!grid-cols-4" />
        </Container>

        <Section id="classes" labelledBy="classes-heading" tone="paper">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 id="classes-heading" className="tbm-heading tbm-voice-brawlers-boxing lg:col-span-5">
              Choose your session
            </h2>
            <p className="tbm-prose max-w-[42rem] lg:col-span-7">
              Our {day} boxing programme offers four age-based sessions for
              children and teenagers aged {ages}. From first-time beginners to
              developing young boxers, every session is designed to build
              confidence, discipline, fitness and boxing skills.
            </p>
          </div>
          <div className="mt-8 lg:mt-10">
            <SessionTable
              caption={`${programme.name} ${day} classes`}
              sessions={sessions}
              detailed
            />
          </div>
        </Section>

        {datesAhead.length > 0 && (
          <Section id="dates" labelledBy="dates-heading">
            <h2 id="dates-heading" className="tbm-heading tbm-voice-brawlers-boxing">
              Term dates
            </h2>
            <TermDates items={datesAhead} programmeName={programme.name} />
          </Section>
        )}

        <Section id="register" labelledBy="register-heading">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <h2 id="register-heading" className="tbm-heading tbm-voice-brawlers-boxing">
                {takingMembers && "Registration open"}
                {open && !takingMembers && "Registration"}
                {!open && "Registration closed"}
              </h2>
              <p className="tbm-prose mt-5 max-w-[34rem]">
                Join our {programme.name} programme at {venue.name}. We offer
                weekly {day} boxing sessions for children and teenagers aged{" "}
                {ages}, including dedicated Boys Only and Girls Only classes.
              </p>
              <TermNotice term={term} />
              {takingMembers && (
                <p className="tbm-prose mt-4 max-w-[34rem]">
                  New members are welcome throughout the term. Membership fees
                  are adjusted based on the number of sessions remaining.
                </p>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink to={register.to}>{register.label}</ButtonLink>
                {open && <TextLink to="/contact">Ask a question</TextLink>}
              </div>
            </div>

            <div>
              <ul className="grid grid-cols-3 gap-3 sm:gap-5">
                {classPhotos.map(({ name, photo }) => (
                  <li key={name}>
                    <figure>
                      <Photo
                        photo={photo}
                        sizes="(min-width: 1024px) 190px, 30vw"
                        className="w-full"
                      />
                      <figcaption className="mt-2 font-semibold">{name}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <FactList
                facts={getTermFacts(brawlersBoxing)}
                className="mt-7 border-t-2 border-ink pt-6"
              />
            </div>
          </div>
        </Section>

        <Section labelledBy="benefits-heading" tone="ink">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="benefits-heading"
                className="tbm-heading tbm-voice-brawlers-boxing"
              >
                More than punches
              </h2>
              <p className="mt-3">What young people gain</p>
            </div>
            <ul className="tbm-voice-brawlers-boxing grid gap-x-12 text-2xl leading-tight sm:grid-cols-2 lg:col-span-8 lg:text-[2rem]">
              {benefits.map((benefit) => (
                <li key={benefit} className="border-t-4 border-brawlers py-4 lg:py-5">
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section labelledBy="origin-heading">
          <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
            <div>
              <h2 id="origin-heading" className="tbm-heading tbm-voice-brawlers-boxing max-w-[14em]">
                Born from community. Built through boxing.
              </h2>
              <div className="tbm-prose mt-6 max-w-[40rem] space-y-4">
                <p>
                  Born in the aftermath of London 2012, Brawlers Boxing was
                  founded by Coach H to harness the power of boxing for community
                  change.
                </p>
                <p>
                  The project emerged to tackle youth delinquency and promote
                  physical participation and better health. Along the way, the
                  club has transformed lives and earned recognition including the{" "}
                  <strong>Tower Hamlets Community Safety Awards</strong> and a
                  finalist place in{" "}
                  <strong>The English Asian Business Awards</strong> by Lloyds
                  Bank.
                </p>
              </div>
              <p className="tbm-link-row mt-6">
                <TextLink to="/founder">Read the founder’s story</TextLink>
              </p>
            </div>
            <figure className="max-w-[24rem]">
              <Photo
                photo={photos.businessAwards}
                sizes="(min-width: 1024px) 384px, 90vw"
                className="w-full"
              />
              <figcaption className="mt-2 text-[0.9375rem] text-ink-soft">
                The English Asian Business Awards
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section labelledBy="campaign-heading" tone="paper">
          <div className="grid items-center gap-x-16 gap-y-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Photo
              photo={photos.steelWarrior}
              sizes="(min-width: 1344px) 490px, (min-width: 768px) 40vw, 100vw"
              className="aspect-[6/5] w-full object-cover object-top"
            />
            <div>
              <h2 id="campaign-heading" className="tbm-heading tbm-voice-brawlers-boxing tbm-heading-minor">
                STEEL Warrior campaign
              </h2>
              <p className="tbm-prose mt-4 max-w-[40rem]">
                Brawlers Boxing has supported the STEEL Warrior reducing knife
                crime campaign, using sport, discipline and positive role models
                to help guide young people away from violence and towards
                confidence, purpose and community.
              </p>
              <ul className="mt-6 grid max-w-[40rem] gap-x-10 font-medium sm:grid-cols-2">
                {campaignAims.map((aim) => (
                  <li key={aim} className="border-t border-rule py-2.5">
                    {aim}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="gallery" labelledBy="gallery-heading">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 id="gallery-heading" className="tbm-heading tbm-voice-brawlers-boxing lg:col-span-7">
              Inside {programme.name}
            </h2>
            <p className="tbm-prose max-w-[36rem] lg:col-span-5">
              A look at the training environment, community spirit and moments
              that define the Brawlers experience.
            </p>
          </div>
          <div className="mt-8">
            <Gallery
              photos={brawlersGallery}
              basePath={programme.path}
              label={`${programme.name} photographs`}
            />
          </div>
        </Section>

        <Section labelledBy="join-heading" className="!pt-0">
          <div className="grid items-end gap-x-12 gap-y-6 border-t-2 border-ink pt-9 lg:grid-cols-12 lg:pt-12">
            <div className="lg:col-span-8">
              <h2 id="join-heading" className="tbm-heading tbm-voice-brawlers-boxing tbm-heading-minor">
                Learn to box in a positive environment
              </h2>
              <p className="tbm-prose mt-4 max-w-[42rem]">
                {programme.name} runs {day} classes split by age and level, led
                by experienced coaches who prioritise safety, confidence and
                long-term development.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink to={register.to}>{register.label}</ButtonLink>
            </div>
          </div>
        </Section>
      </main>
    </GalleryPage>
  );
}
