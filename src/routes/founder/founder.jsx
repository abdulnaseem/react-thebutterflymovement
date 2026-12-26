import SEO from "../../components/SEO";
import ButtonLink from "../../components/common/ButtonLink";
import Photo from "../../components/common/Photo";
import TextLink from "../../components/common/TextLink";
import Section from "../../components/layout/Section";
import {
  achievements,
  credentials,
  founder,
  journey,
} from "../../data/founder";
import { photos } from "../../data/photos";
import { getProgramme } from "../../data/programmes";

const initiatives = [
  {
    programme: getProgramme("brawlers-boxing"),
    photo: photos.boxingGloves,
    crop: "object-bottom",
    text: "Award-winning community boxing club using sport as a tool for youth engagement and personal transformation",
  },
  {
    programme: getProgramme("grappling"),
    photo: photos.grapplingTraining,
    crop: "object-center",
    text: "Premier grappling academy fostering discipline, respect, and community through Brazilian Jiu-Jitsu",
  },
];

export default function Founder() {
  return (
    <>
      <SEO
        title="Abdul Hannan, Founder | The Butterfly Movement"
        description="Meet Abdul Hannan, known as Coach H, the founder of The Butterfly Movement. A story of community work, youth engagement and combat sports rooted in Shadwell, Tower Hamlets."
        path="/founder"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        {/* On wide screens the portrait fills the left side, edge to edge. */}
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr]">
          <header className="px-5 pb-7 pt-9 sm:px-8 lg:col-start-2 lg:pb-0 lg:pl-16 lg:pr-12 lg:pt-16">
            <p className="font-medium text-ink-soft">Meet our founder</p>
            <h1 className="tbm-display mt-3">{founder.name}</h1>
            <p className="mt-4 text-xl font-semibold leading-snug lg:text-2xl">
              Social innovator, mixed martial artist, community leader
            </p>
          </header>

          <div className="lg:relative lg:row-span-2 lg:row-start-1">
            <Photo
              photo={photos.abdulHannan}
              sizes="(min-width: 1024px) 42vw, 100vw"
              priority
              className="tbm-wing-cut aspect-[4/5] max-h-[36rem] w-full object-cover object-top lg:absolute lg:inset-0 lg:h-full lg:max-h-none"
            />
          </div>

          <div className="px-5 pb-12 pt-9 sm:px-8 lg:col-start-2 lg:pb-16 lg:pl-16 lg:pr-12">
            <h2 className="tbm-subheading">
              From Tower Hamlets to community champion
            </h2>
            <div className="tbm-prose mt-4 max-w-[38rem] space-y-4">
              <p>
                <strong>{founder.name}</strong>, known throughout the community
                as <strong>Coach H</strong>, grew up in Shadwell, Tower Hamlets,
                facing the challenges of socio-economic disadvantage firsthand.
                These experiences forged his determination to create meaningful
                change through physical and educational empowerment.
              </p>
              <p>
                The ‘H’ in Coach H has sparked much discussion – some say it
                stands for <strong>Hope</strong>, others for{" "}
                <strong>Heart</strong> or <strong>Humanity</strong>. Perhaps it
                represents all these qualities and the holistic approach he
                brings to community transformation.
              </p>
            </div>
            <figure className="mt-7 max-w-[38rem] border-l-4 border-bronze pl-5">
              <blockquote className="font-reading text-xl italic leading-normal">
                “Youth and community work isn’t a{" "}
                <span className="whitespace-nowrap">9-to-5</span> job&nbsp;–
                it’s a way of life. To bring out the best in others, we must be
                willing to give our best every day.”
              </blockquote>
              <figcaption className="mt-2 font-semibold">Coach H</figcaption>
            </figure>
            <p className="tbm-link-row mt-7">
              {founder.social.map((account) => (
                <TextLink
                  key={account.label}
                  to={account.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {account.label}
                  <span className="sr-only">
                    {" "}
                    ({founder.name}, opens in a new tab)
                  </span>
                </TextLink>
              ))}
            </p>
          </div>
        </div>

        <Section labelledBy="journey-heading" tone="paper">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 id="journey-heading" className="tbm-heading lg:col-span-5">
              Coach H’s journey
            </h2>
            <p className="tbm-prose max-w-[40rem] lg:col-span-7">
              A timeline of community work, youth engagement, and combat sports
              initiatives rooted in Shadwell, Tower Hamlets.
            </p>
          </div>
          <ol className="mt-8 border-b border-ink/20 lg:mt-12">
            {journey.map((step) => (
              <li
                key={step.id}
                className="grid gap-x-12 gap-y-2 border-t border-ink/20 py-6 md:grid-cols-12 lg:py-7"
              >
                <p
                  className={`md:col-span-3 lg:col-span-2 ${
                    step.date
                      ? "tbm-subheading"
                      : "font-medium text-olive md:pt-1.5"
                  }`}
                >
                  {step.date ?? step.kind}
                </p>
                <div className="md:col-span-4 lg:col-span-5">
                  <h3 className="text-xl font-semibold leading-snug tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-ink-soft">{step.place}</p>
                </div>
                <p className="tbm-prose max-w-[34rem] md:col-span-5">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section labelledBy="initiatives-heading">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 id="initiatives-heading" className="tbm-heading lg:col-span-5">
              Community initiatives
            </h2>
            <p className="tbm-prose max-w-[40rem] lg:col-span-7">
              Transforming lives through innovative projects that combine
              physical activity with personal development.
            </p>
          </div>
          <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-12">
            {initiatives.map(({ programme, photo, crop, text }) => (
              <article key={programme.id}>
                <Photo
                  photo={photo}
                  sizes="(min-width: 1344px) 600px, (min-width: 640px) 48vw, 100vw"
                  className={`aspect-[3/2] w-full object-cover ${crop}`}
                />
                <h3 className={`tbm-subheading tbm-voice-${programme.id} mt-5`}>
                  {programme.name}
                </h3>
                <p className="tbm-prose mt-2 max-w-[34rem]">{text}.</p>
                <p className="tbm-link-row mt-4">
                  <TextLink to={programme.path}>
                    Explore {programme.name}
                  </TextLink>
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section labelledBy="achievements-heading" tone="forest">
          <figure>
            <blockquote className="tbm-quote max-w-[24em]">
              “True empowerment flows through two streams: education that
              enlightens the mind, and exercise that strengthens the body and
              spirit.”
            </blockquote>
            <figcaption className="mt-5 font-semibold">Coach H</figcaption>
          </figure>
          <div className="mt-12 grid gap-x-12 gap-y-4 border-t border-white/30 pt-10 lg:mt-16 lg:grid-cols-12 lg:pt-14">
            <h2 id="achievements-heading" className="tbm-heading lg:col-span-5">
              Sporting achievements
            </h2>
            <p className="tbm-prose max-w-[40rem] lg:col-span-7">
              A testament to discipline, perseverance, and competitive spirit
              across multiple sports and challenges.
            </p>
          </div>
          <ul className="mt-8 lg:mt-12">
            {achievements.map((achievement) => (
              <li
                key={achievement.id}
                className="grid gap-x-12 gap-y-1.5 border-t border-white/30 py-5 md:grid-cols-12"
              >
                <p className="tbm-subheading md:col-span-2">
                  {achievement.year}
                </p>
                <h3 className="text-xl font-semibold leading-snug tracking-tight md:col-span-5">
                  {achievement.title}
                </h3>
                <p className="tbm-prose max-w-[36rem] md:col-span-5">
                  {achievement.text}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section labelledBy="credentials-heading">
          <h2 id="credentials-heading" className="sr-only">
            Qualifications and training
          </h2>
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
            {credentials.map((group) => (
              <div key={group.id}>
                <h3 className="tbm-heading tbm-heading-minor">{group.title}</h3>
                <p className="tbm-prose mt-3 lg:min-h-[2lh]">{group.intro}.</p>
                <ul className="mt-6 border-b border-rule">
                  {group.items.map((item) => (
                    <li key={item.name} className="border-t border-rule py-4">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-ink-soft">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section labelledBy="involved-heading" tone="paper">
          <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 id="involved-heading" className="tbm-heading tbm-heading-minor">
                Inspired by the journey?
              </h2>
              <p className="tbm-prose mt-4 max-w-[42rem]">
                Join Coach H and our community in creating positive change
                through movement and mentorship.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink to="/contact">Get involved today</ButtonLink>
            </div>
          </div>
        </Section>
      </main>
    </>
  );
}
