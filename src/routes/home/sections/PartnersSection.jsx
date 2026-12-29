import Section from "../../../components/layout/Section";
import VideoLink from "../../../components/common/VideoLink";
import { partners } from "../../../data/partners";

export default function PartnersSection() {
  return (
    <Section labelledBy="partners-heading" className="!pt-0">
      <div className="border-t-2 border-ink pt-9 lg:pt-12">
        <h2 id="partners-heading" className="tbm-heading tbm-heading-minor max-w-[40rem]">
          Working together for Tower Hamlets
        </h2>
        <p className="tbm-prose mt-4 max-w-[46rem]">
          The Butterfly Movement works alongside trusted community organisations
          to provide safe training spaces, promote opportunities, and deliver
          impactful programmes for young people across Tower Hamlets. These
          partnerships enable us to create lasting opportunities through boxing,
          grappling, education, and mentorship.
        </p>
        <ul className="mt-7 lg:mt-8">
          {partners.map((partner) => (
            <li
              key={partner.id}
              className="grid grid-cols-[8rem_1fr] items-center gap-x-5 gap-y-3 border-t border-rule py-5 sm:gap-x-10 sm:gap-y-1 lg:grid-cols-[8rem_minmax(0,4fr)_minmax(0,7fr)]"
            >
              <span
                className={`flex h-[5.5rem] w-32 items-center justify-center overflow-hidden border sm:row-span-2 lg:row-span-1 ${
                  partner.logo.onDark ? "border-ink bg-ink" : "border-rule"
                }`}
              >
                <img
                  src={partner.logo.src}
                  alt=""
                  width={partner.logo.width}
                  height={partner.logo.height}
                  loading="lazy"
                  style={{ height: partner.logo.displayHeight }}
                  className="w-auto max-w-none shrink-0"
                />
              </span>
              <h3 className="text-balance text-xl font-semibold leading-tight tracking-tight lg:text-2xl">
                {partner.name}
              </h3>
              <div className="max-sm:col-span-2">
                <p className="text-pretty">{partner.description}</p>
                {partner.video && (
                  <VideoLink
                    video={partner.video}
                    label={`${partner.name} collaboration video`}
                    className="mt-3"
                  >
                    Watch our collaboration
                  </VideoLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
