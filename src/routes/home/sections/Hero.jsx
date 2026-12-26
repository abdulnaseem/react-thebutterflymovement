import ButtonLink from "../../../components/common/ButtonLink";
import Photo from "../../../components/common/Photo";
import TextLink from "../../../components/common/TextLink";
import { photos } from "../../../data/photos";
import { brawlersBoxing } from "../../../data/sessions";
import { getRegistrationLink } from "../../../utils/term";

export default function Hero() {
  const join = getRegistrationLink(
    brawlersBoxing.registration,
    "Join Brawlers Boxing",
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="grid lg:min-h-[min(clamp(36rem,42vw,44rem),calc(100svh-var(--tbm-header-height)))] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]"
    >
      <div className="flex flex-col justify-center px-5 pb-9 pt-9 sm:px-8 lg:py-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))] lg:pr-10">
        <h1 id="hero-heading" className="tbm-display">
          Small movements, big change.
        </h1>
        <p className="tbm-lead mt-5 max-w-[34rem] lg:mt-6">
          The Butterfly Movement brings together education, combat sports, and
          community work to unlock potential in young people and adults across
          Shadwell, Tower Hamlets and beyond.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink to="/#programmes">See our programmes</ButtonLink>
          <TextLink to={join.to}>{join.label}</TextLink>
        </div>
      </div>

      {/* The photograph fills this box, so its shape never sets the height. */}
      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto">
        <Photo
          photo={photos.trainingEmbrace}
          sizes="(min-width: 1024px) 48vw, 100vw"
          priority
          className="tbm-wing-cut absolute inset-0 h-full w-full object-cover object-[50%_18%]"
        />
      </div>
    </section>
  );
}
