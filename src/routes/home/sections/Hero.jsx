import { useState } from "react";
import ButtonLink from "../../../components/common/ButtonLink";
import TextLink from "../../../components/common/TextLink";
import VideoLink from "../../../components/common/VideoLink";
import { brawlersBoxing } from "../../../data/sessions";
import { videos } from "../../../data/videos";
import { getRegistrationLink } from "../../../utils/term";
import HeroMedia from "./HeroMedia";

export default function Hero() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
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
        <VideoLink
          video={videos.promotional}
          label="The Butterfly Movement promotional video"
          onOpenChange={setIsDialogOpen}
          className="mt-3 self-start lg:mt-5"
        >
          See us in action
        </VideoLink>
      </div>

      <HeroMedia isHeld={isDialogOpen} />
    </section>
  );
}
