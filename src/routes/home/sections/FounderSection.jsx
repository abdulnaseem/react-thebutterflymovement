import Section from "../../../components/layout/Section";
import Photo from "../../../components/common/Photo";
import TextLink from "../../../components/common/TextLink";
import { photos } from "../../../data/photos";

export default function FounderSection() {
  return (
    <Section labelledBy="founder-heading">
      <div className="grid items-center gap-x-10 gap-y-7 sm:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
        <Photo
          photo={photos.abdulHannan}
          sizes="(min-width: 1344px) 395px, (min-width: 640px) 33vw, 100vw"
          className="aspect-square w-full object-cover object-top sm:aspect-[4/5]"
        />
        <div>
          <h2 id="founder-heading" className="sr-only">
            Our founder, Abdul Hannan
          </h2>
          <figure>
            <blockquote className="tbm-quote">
              “Youth and community work isn’t a{" "}
              <span className="whitespace-nowrap">9-to-5</span> job&nbsp;–
              it’s a way of life. To bring out the best in others, we must be
              willing to give our best every day.”
            </blockquote>
            <figcaption className="mt-6">
              <span className="block font-semibold">
                Abdul Hannan, known as Coach H
              </span>
              <span className="text-ink-soft">Founder and Head Coach</span>
            </figcaption>
          </figure>
          <p className="tbm-link-row mt-6">
            <TextLink to="/founder">Read the founder’s story</TextLink>
            <TextLink to="/team">Meet our team</TextLink>
          </p>
        </div>
      </div>
    </Section>
  );
}
