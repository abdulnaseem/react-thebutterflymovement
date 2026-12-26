import PropTypes from "prop-types";
import brawlersLogo from "../../../assets/images/web/brawlers-boxing-logo-360.webp";
import Section from "../../../components/layout/Section";
import Photo from "../../../components/common/Photo";
import TextLink from "../../../components/common/TextLink";
import { photos } from "../../../data/photos";
import { getProgramme } from "../../../data/programmes";

const brawlers = getProgramme("brawlers-boxing");
const grappling = getProgramme("grappling");
const withoutPages = ["saved-by-the-bell", "wise-workshops"].map(getProgramme);

export default function ProgrammesSection() {
  return (
    <Section id="programmes" labelledBy="programmes-heading">
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
        <h2 id="programmes-heading" className="tbm-heading lg:col-span-7">
          Our programmes
        </h2>
        <p className="tbm-lead max-w-[36rem] lg:col-span-5">
          Our programmes use movement, mentoring and education to help young
          people develop confidence, discipline and positive life skills.
        </p>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-10 lg:grid-cols-12 lg:gap-x-12">
        <article id={brawlers.id} className="tbm-anchor lg:col-span-7">
          <Photo
            photo={photos.boxingGloves}
            sizes="(min-width: 1344px) 710px, (min-width: 1024px) 53vw, (min-width: 768px) 46vw, 100vw"
            className="aspect-[3/2] w-full object-cover object-[50%_88%] md:aspect-[5/4] lg:aspect-auto lg:h-[22rem] xl:h-96"
          />
          <div className="mt-5">
            <img
              src={brawlersLogo}
              alt="Brawlers Boxing logo"
              width="360"
              height="284"
              loading="lazy"
              className="float-right ml-5 h-auto w-[5.25rem] lg:w-32"
            />
            <ProgrammeText programme={brawlers}>
              <TextLink to={brawlers.path}>About {brawlers.name}</TextLink>
              <TextLink to="/#sessions">Session times and fees</TextLink>
            </ProgrammeText>
          </div>
        </article>

        <article id={grappling.id} className="tbm-anchor lg:col-span-5">
          <Photo
            photo={photos.grapplingTraining}
            sizes="(min-width: 1344px) 500px, (min-width: 1024px) 38vw, (min-width: 768px) 46vw, 100vw"
            className="aspect-[5/4] w-full object-cover object-[50%_54%] lg:aspect-auto lg:h-[22rem] xl:h-96"
          />
          <div className="mt-5">
            <ProgrammeText programme={grappling}>
              <TextLink to={grappling.path}>About {grappling.name}</TextLink>
            </ProgrammeText>
          </div>
        </article>
      </div>

      <div className="mt-10 grid bg-olive-tint md:grid-cols-2 lg:mt-12">
        {withoutPages.map((programme) => (
          <article
            key={programme.id}
            id={programme.id}
            className="tbm-anchor border-olive/30 px-5 py-7 sm:px-8 max-md:[&+&]:border-t md:[&+&]:border-l lg:px-10 lg:py-10"
          >
            <ProgrammeText
              programme={programme}
              headingClass="tbm-heading tbm-heading-minor"
            >
              <TextLink to="/contact">Ask about {programme.name}</TextLink>
            </ProgrammeText>
          </article>
        ))}
      </div>
    </Section>
  );
}

function ProgrammeText({
  programme,
  headingClass = "tbm-subheading",
  children,
}) {
  return (
    <>
      <h3 className={`${headingClass} tbm-voice-${programme.id}`}>
        {programme.name}
      </h3>
      <p className="mt-1 font-medium text-olive">{programme.discipline}</p>
      <p className="tbm-prose mt-3 max-w-[34rem]">{programme.description}</p>
      <p className="tbm-link-row mt-4">{children}</p>
    </>
  );
}

ProgrammeText.propTypes = {
  programme: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    discipline: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  headingClass: PropTypes.string,
  children: PropTypes.node.isRequired,
};
