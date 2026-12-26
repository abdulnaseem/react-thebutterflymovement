import SEO from "../../components/SEO";
import FactList from "../../components/common/FactList";
import Photo from "../../components/common/Photo";
import TextLink from "../../components/common/TextLink";
import Container from "../../components/layout/Container";
import PageHeader from "../../components/layout/PageHeader";
import { photos } from "../../data/photos";
import { programmes } from "../../data/programmes";
import { brawlersBoxing } from "../../data/sessions";
import { formatAges, getAgeRange } from "../../utils/term";

const { day, sessions, venue } = brawlersBoxing;

/** What this page adds to the shared details in data/programmes.js. */
const extras = {
  "brawlers-boxing": {
    photo: photos.boxingGloves,
    crop: "object-bottom",
    facts: [
      { label: "When", value: `${day}s` },
      { label: "Ages", value: formatAges(getAgeRange(sessions)) },
      { label: "Where", value: venue.name },
    ],
  },
  grappling: { photo: photos.grapplingGuard, crop: "object-top" },
};

export default function Projects() {
  return (
    <>
      <SEO
        title="Our Programmes | The Butterfly Movement"
        description="Our programmes use movement, mentoring and education to help young people develop confidence, discipline and positive life skills."
        path="/projects"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Container className="pb-14 pt-9 lg:pb-24 lg:pt-14">
          <PageHeader title="Our programmes">
            Our programmes use movement, mentoring and education to help young
            people develop confidence, discipline and positive life skills.
          </PageHeader>

          <div className="mt-10 border-b border-rule lg:mt-14">
            {programmes.map((programme) => {
              const { photo, crop, facts } = extras[programme.id] ?? {};

              return (
                <article
                  key={programme.id}
                  id={programme.id}
                  className="tbm-anchor grid gap-x-12 gap-y-4 border-t-2 border-ink py-7 md:grid-cols-12 md:max-lg:grid-rows-[auto_1fr] lg:py-10"
                >
                  <div className="md:col-span-5">
                    <h2
                      className={`tbm-heading tbm-voice-${programme.id}`}
                    >
                      {programme.name}
                    </h2>
                    <p className="mt-1 font-medium text-olive">
                      {programme.discipline}
                    </p>
                  </div>

                  <div className={`md:col-span-7 md:max-lg:row-span-2 ${photo ? "lg:col-span-4" : ""}`}>
                    <p className="tbm-prose max-w-[34rem]">
                      {programme.description}
                    </p>
                    {facts && (
                      <FactList facts={facts} className="mt-5 grid-cols-2" />
                    )}
                    <p className="tbm-link-row mt-5">
                      <TextLink to={programme.path ?? "/contact"}>
                        {programme.path ? "About" : "Ask about"} {programme.name}
                      </TextLink>
                    </p>
                  </div>

                  {photo && (
                    <Photo
                      photo={photo}
                      sizes="(min-width: 1024px) 24vw, (min-width: 768px) 40vw, 100vw"
                      className={`aspect-[3/2] w-full object-cover max-md:order-first md:max-lg:col-span-5 lg:col-span-3 lg:aspect-square ${crop}`}
                    />
                  )}
                </article>
              );
            })}
          </div>
        </Container>
      </main>
    </>
  );
}
