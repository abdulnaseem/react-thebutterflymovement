import Section from "../../../components/layout/Section";
import SessionTable from "../../../components/programmes/SessionTable";
import DatesAheadSummary from "../../../components/programmes/DatesAheadSummary";
import TermNotice from "../../../components/programmes/TermNotice";
import ButtonLink from "../../../components/common/ButtonLink";
import FactList from "../../../components/common/FactList";
import TextLink from "../../../components/common/TextLink";
import { getProgramme } from "../../../data/programmes";
import { brawlersBoxing } from "../../../data/sessions";
import {
  formatAges,
  getAgeRange,
  getDatesAhead,
  getMainTerm,
  getRegistrationLink,
  getTermFacts,
  isTakingMembers,
} from "../../../utils/term";

const programme = getProgramme("brawlers-boxing");

export default function SessionsSection() {
  const { day, terms, venue, sessions, registration } = brawlersBoxing;
  const term = getMainTerm(terms);
  // The main term has its own notice, so only the rest is summarised.
  const comingUp = getDatesAhead(brawlersBoxing).filter(
    ({ id }) => id !== term.id,
  );
  const open = registration.status === "open";
  const signUp = getRegistrationLink(registration, "Sign up now");

  return (
    <Section id="sessions" labelledBy="sessions-heading" tone="paper">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr]">
        <div>
          <h2 id="sessions-heading" className="tbm-heading">
            {day}s with {programme.name}
          </h2>
          <p className="tbm-prose mt-5 max-w-[34rem]">
            Weekly {day} boxing sessions at {venue.name}, designed for
            children and teenagers aged {formatAges(getAgeRange(sessions))}.
          </p>
          <TermNotice term={term} />
          {isTakingMembers(term, registration) && (
            <p className="tbm-prose mt-4 max-w-[34rem]">
              New members can join throughout the term, with fees adjusted
              according to the sessions remaining.
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink to={signUp.to}>{signUp.label}</ButtonLink>
            {open && <TextLink to="/contact">Ask a question</TextLink>}
          </div>
        </div>

        <div className="lg:row-span-2">
          <SessionTable
            caption={`${programme.name} ${day} class times`}
            sessions={sessions}
          />
          <FactList facts={getTermFacts(brawlersBoxing)} className="mt-8" />
        </div>

        {comingUp.length > 0 && (
          <DatesAheadSummary
            items={comingUp}
            detailsTo={`${programme.path}#dates`}
          />
        )}
      </div>
    </Section>
  );
}
