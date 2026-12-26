import logo from "../../assets/images/web/logo-on-light-640.png";
import { footerNavigation } from "../../data/navigation";
import { brawlersBoxing } from "../../data/sessions";
import { site } from "../../data/site";
import AppLink from "../common/AppLink";
import EmailLink from "../common/EmailLink";
import TextLink from "../common/TextLink";
import Container from "./Container";

const linkClass =
  "inline-flex min-h-11 items-center lg:min-h-8 underline-offset-4 hover:underline";

export default function Footer() {
  const { venue } = brawlersBoxing;

  return (
    <footer className="tbm-site border-t border-rule !bg-paper">
      <Container className="pb-6 pt-10 lg:pb-8 lg:pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <img
              src={logo}
              alt={site.name}
              width="640"
              height="507"
              loading="lazy"
              className="h-auto w-32 lg:w-40"
            />
          </div>

          {footerNavigation.map((group) => (
            <nav
              key={group.id}
              aria-labelledby={`footer-${group.id}`}
              className="lg:col-span-2"
            >
              <h2 id={`footer-${group.id}`} className="mb-2 font-semibold">
                {group.label}
              </h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.id}>
                    <AppLink to={link.to} className={linkClass}>
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-4">
            <h2 className="mb-2 font-semibold">Contact</h2>
            <p className="flex flex-col items-start gap-[1.0625rem] max-lg:mt-3 lg:gap-1">
              <EmailLink email={site.email} />
              <TextLink to={site.phone.href}>{site.phone.display}</TextLink>
            </p>
            <address className="mt-4 not-italic">
              Boxing sessions: {venue.name},
              <br />
              {venue.address}
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-rule pt-4 text-[0.9375rem]">
          <p className="text-ink-soft">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {site.social.map((profile) => (
              <li key={profile.label}>
                <AppLink
                  to={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} font-semibold`}
                >
                  {profile.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
