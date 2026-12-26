import PropTypes from "prop-types";
import SEO from "../../components/SEO";
import ButtonLink from "../../components/common/ButtonLink";
import Photo from "../../components/common/Photo";
import Container from "../../components/layout/Container";
import Section from "../../components/layout/Section";
import { photos } from "../../data/photos";
import {
  butterflyEffect,
  butterflyGuard,
  muhammadAli,
  values,
} from "../../data/story";

function Paragraphs({ items }) {
  return (
    <div className="tbm-prose max-w-[38rem] space-y-4">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

Paragraphs.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default function OurStory() {
  const [effectLead, ...effectRest] = butterflyEffect;

  return (
    <>
      <SEO
        title="About The Butterfly Movement | Youth Empowerment & Community Change"
        description="Learn about The Butterfly Movement, our story, values and mission to support young people through education, combat sports and community work."
        path="/our-story"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Container className="pt-9 lg:pt-14">
          <h1 className="tbm-display">
            Small movements, <span className="inline-block">big change</span>
          </h1>
        </Container>

        {/* The photograph runs off the right-hand edge of the screen. */}
        <div className="mt-6 grid gap-y-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:pl-[max(3rem,calc(50vw-39rem))]">
          <p className="tbm-lead max-w-[36rem] px-5 sm:px-8 lg:self-end lg:px-0 lg:pr-12">
            The Butterfly Movement brings together education, combat sports,
            and community work to unlock potential in young people and adults
            across Shadwell, Tower Hamlets and beyond.
          </p>
          <Photo
            photo={photos.butterfly}
            sizes="(min-width: 1024px) 66vw, 100vw"
            priority
            className="tbm-wing-cut aspect-[4/3] max-h-[38rem] w-full object-cover object-[50%_65%] sm:aspect-[3/2]"
          />
        </div>

        <Section labelledBy="effect-heading">
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
            <h2 id="effect-heading" className="tbm-heading lg:col-span-5">
              The Butterfly Effect
            </h2>
            <div className="lg:col-span-7">
              <p className="tbm-quote mb-6 max-w-[40rem]">{effectLead}</p>
              <Paragraphs items={effectRest} />
            </div>
          </div>
        </Section>

        <Section labelledBy="ali-heading" tone="paper">
          <div className="grid items-center gap-x-12 gap-y-7 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 id="ali-heading" className="tbm-heading mb-5">
                Muhammad Ali
                <span className="tbm-subheading mt-2 block text-olive">
                  “Float like a butterfly”
                </span>
              </h2>
              <Paragraphs items={muhammadAli} />
            </div>
            <Photo
              photo={photos.muhammadAli}
              sizes="(min-width: 1344px) 490px, (min-width: 768px) 38vw, 100vw"
              className="h-auto w-full md:col-span-5"
            />
          </div>
        </Section>

        <Section labelledBy="guard-heading">
          <div className="grid items-center gap-x-12 gap-y-7 md:grid-cols-12">
            <Photo
              photo={photos.butterflyGuard}
              sizes="(min-width: 1344px) 380px, (min-width: 768px) 38vw, 100vw"
              className="h-auto w-full md:col-span-5 lg:col-span-4 lg:col-start-2"
            />
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <h2 id="guard-heading" className="tbm-heading mb-5">
                The Butterfly Guard
              </h2>
              <Paragraphs items={butterflyGuard} />
            </div>
          </div>
        </Section>

        <Section labelledBy="values-heading" tone="forest">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 id="values-heading" className="tbm-heading lg:col-span-5">
              Values and beliefs
            </h2>
            <p className="tbm-lead max-w-[40rem] lg:col-span-7">
              Our values shape every session, conversation, and decision.
              Together, they form the acronym <strong>B.U.T.T.E.R</strong>,
              reflecting how we aim to support growth, resilience, and
              long-lasting change.
            </p>
          </div>

          <ul className="mt-9 border-b border-white/30 lg:mt-14">
            {values.map((value) => (
              <li
                key={value.name}
                className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-x-4 border-t border-white/30 py-5 md:grid-cols-[6rem_minmax(0,4fr)_minmax(0,7fr)] md:gap-x-6 lg:grid-cols-12 lg:gap-x-12 lg:py-4"
              >
                <span
                  aria-hidden="true"
                  className="tbm-initial max-md:row-span-2 max-md:self-start lg:col-span-2"
                >
                  {value.name.charAt(0)}
                </span>
                <h3 className="tbm-subheading lg:col-span-3">{value.name}</h3>
                <p className="tbm-prose max-w-[38rem] max-md:mt-1.5 lg:col-span-7">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>

          <ButtonLink to="/contact" className="mt-9 lg:mt-12">
            Fly with us
          </ButtonLink>
        </Section>
      </main>
    </>
  );
}
