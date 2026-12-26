import PropTypes from "prop-types";
import SEO from "../../components/SEO";
import Photo from "../../components/common/Photo";
import TextLink from "../../components/common/TextLink";
import Container from "../../components/layout/Container";
import PageHeader from "../../components/layout/PageHeader";
import { team } from "../../data/team";

function Person({ person }) {
  return (
    <article className="grid gap-x-12 gap-y-5 border-t border-rule py-8 md:grid-cols-12 lg:py-10">
      <div className="md:col-span-5">
        <h3 className="tbm-subheading">{person.name}</h3>
        <p className="mt-1.5 font-medium text-olive">{person.role}</p>
        {person.photo && (
          <Photo
            photo={person.photo}
            sizes="208px"
            className="mt-5 aspect-[4/5] w-40 object-cover object-top lg:w-52"
          />
        )}
      </div>

      <div className="max-w-[42rem] md:col-span-7">
        <p className="tbm-prose">{person.bio}</p>
        {person.skills && (
          <p className="mt-4">
            <span className="sr-only">Skills: </span>
            {person.skills}
          </p>
        )}
        {person.motto && (
          <p className="mt-1 font-reading text-lg italic">“{person.motto}”</p>
        )}
        {person.qualifications && (
          <>
            <h4 className="mt-6 font-semibold">Qualifications</h4>
            <ul className="mt-2">
              {person.qualifications.map((qualification) => (
                <li key={qualification} className="border-t border-rule py-2">
                  {qualification}
                </li>
              ))}
            </ul>
          </>
        )}
        {person.link && (
          <p className="tbm-link-row mt-6">
            <TextLink to={person.link.to}>{person.link.label}</TextLink>
          </p>
        )}
      </div>
    </article>
  );
}

Person.propTypes = {
  person: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    skills: PropTypes.string,
    motto: PropTypes.string,
    qualifications: PropTypes.arrayOf(PropTypes.string),
    photo: PropTypes.object,
    link: PropTypes.shape({
      to: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  }).isRequired,
};

export default function Team() {
  return (
    <>
      <SEO
        title="Meet Our Team | The Butterfly Movement"
        description="Meet the coaches, mentors and professionals behind The Butterfly Movement, delivering boxing, grappling, mentoring and youth development programmes."
        path="/team"
        image="/logo.png"
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Container className="pb-10 pt-9 lg:pb-16 lg:pt-14">
          <PageHeader title="The people behind the movement">
            Our team combines coaching, mentoring, education, technology and
            community experience to create safe, structured and positive
            programmes for young people.
          </PageHeader>

          {team.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="mt-10 border-t-2 border-ink pt-6 lg:mt-14 lg:pt-8"
            >
              <h2
                id={`${group.id}-heading`}
                className="tbm-heading tbm-heading-minor mb-6 lg:mb-8"
              >
                {group.title}
              </h2>
              {group.members.map((person) => (
                <Person key={person.name} person={person} />
              ))}
            </section>
          ))}
        </Container>
      </main>
    </>
  );
}
