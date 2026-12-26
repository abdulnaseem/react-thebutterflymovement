import Section from "../../../components/layout/Section";
import SessionTable from "../../../components/programmes/SessionTable";
import TermFinishedNotice from "../../../components/programmes/TermFinishedNotice";
import ButtonLink from "../../../components/common/ButtonLink";
import FactList from "../../../components/common/FactList";
import TextLink from "../../../components/common/TextLink";
import { getProgramme } from "../../../data/programmes";
import { brawlersBoxing } from "../../../data/sessions";
import {
  formatAges,
  getAgeRange,
  getRegistrationLink,
  getTermFacts,
  getTermPhase,
} from "../../../utils/term";

const programme = getProgramme("brawlers-boxing");

export default function SessionsSection() {
  const { day, term, venue, sessions, registration } = brawlersBoxing;
  const finished = getTermPhase(term) === "finished";
  const open = registration.status === "open";
  const signUp = getRegistrationLink(registration, "Sign up now");

  return (
    <Section id="sessions" labelledBy="sessions-heading" tone="paper">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="sessions-heading" className="tbm-heading">
            {day}s with {programme.name}
          </h2>
          <p className="tbm-prose mt-5 max-w-[34rem]">
            Weekly {day} boxing sessions at {venue.name}, designed for
            children and teenagers aged {formatAges(getAgeRange(sessions))}.
          </p>
          {finished && <TermFinishedNotice term={term} />}
          {!finished && open && (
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

        <div>
          <SessionTable
            caption={`${programme.name} ${day} class times`}
            sessions={sessions}
          />
          <FactList facts={getTermFacts(brawlersBoxing)} className="mt-8" />
        </div>
      </div>
    </Section>
  );
}
