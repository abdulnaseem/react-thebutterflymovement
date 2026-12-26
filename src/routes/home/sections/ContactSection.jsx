import Section from "../../../components/layout/Section";
import ButtonLink from "../../../components/common/ButtonLink";
import EmailLink from "../../../components/common/EmailLink";
import TextLink from "../../../components/common/TextLink";
import { site } from "../../../data/site";

export default function ContactSection() {
  return (
    <Section labelledBy="contact-heading" tone="paper">
      <div className="grid gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id="contact-heading" className="tbm-heading tbm-heading-minor">
          Get in touch
        </h2>
        <div>
          <p className="tbm-lead max-w-[36rem]">
            Questions, collaborations, or ready to join the movement? Reach out
            and we’ll get back to you as soon as we can.
          </p>
          <p className="mt-6 flex flex-col items-start gap-[1.0625rem] text-[clamp(1.0625rem,4.9vw,2rem)] font-semibold tracking-tight lg:gap-3 lg:leading-tight">
            <EmailLink email={site.email} />
            <TextLink to={site.phone.href}>{site.phone.display}</TextLink>
          </p>
          <ButtonLink to="/contact" className="mt-7">
            Send us a message
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
