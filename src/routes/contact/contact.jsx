import SEO from "../../components/SEO";
import ContactForm from "../../components/ContactForm";
import EmailLink from "../../components/common/EmailLink";
import TextLink from "../../components/common/TextLink";
import Container from "../../components/layout/Container";
import { site } from "../../data/site";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact The Butterfly Movement | Youth Programmes in Tower Hamlets"
        description="Contact The Butterfly Movement for Brawlers Boxing registration, youth programme enquiries, partnerships and community support."
        path="/contact"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Container className="pb-12 pt-9 lg:pb-24 lg:pt-14">
          <div className="grid gap-x-12 gap-y-9 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-12">
            <div className="lg:col-span-6">
              <h1 className="tbm-display">Get in touch</h1>
              <p className="tbm-lead mt-5 max-w-[32rem]">
                Questions, collaborations, or ready to join the movement? Reach
                out and we’ll get back to you as soon as we can.
              </p>
              <dl className="mt-8 space-y-6 lg:mt-10">
                <div>
                  <dt className="text-ink-soft">Email us</dt>
                  <dd className="flex text-[clamp(1.0625rem,4.9vw,1.75rem)] font-semibold leading-relaxed tracking-tight sm:mt-1 sm:leading-tight">
                    <EmailLink email={site.email} />
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Call or WhatsApp</dt>
                  <dd className="flex text-[clamp(1.0625rem,4.9vw,1.75rem)] font-semibold leading-relaxed tracking-tight sm:mt-1 sm:leading-tight">
                    <TextLink to={site.phone.href}>{site.phone.display}</TextLink>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="-mx-5 bg-paper px-5 py-10 sm:-mx-8 sm:px-8 lg:col-span-6 lg:row-span-2 lg:mx-0 lg:p-12">
              <ContactForm />
            </div>

            <div className="max-w-[32rem] lg:col-span-6">
              <h2 className="text-xl font-semibold">Response time</h2>
              <p className="tbm-prose mt-1.5">
                We typically respond within <strong>24 hours</strong>. For
                urgent safeguarding matters, please call directly.
              </p>
              <h2 className="mt-7 text-xl font-semibold">
                Your privacy matters
              </h2>
              <p className="tbm-prose mt-1.5">
                We treat all enquiries with strict confidentiality. Your
                information is secure and never shared without your explicit
                consent.
              </p>
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
