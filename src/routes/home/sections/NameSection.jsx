import Section from "../../../components/layout/Section";
import TextLink from "../../../components/common/TextLink";

const alsoNamedFor = [
  {
    title: "Muhammad Ali",
    text: "Ali’s iconic phrase, “Float like a butterfly, sting like a bee”, resonates deeply with our team.",
  },
  {
    title: "The Butterfly Guard",
    text: "One of the oldest and most traditional guard positions in Jiu Jitsu, turning defence into opportunity.",
  },
];

export default function NameSection() {
  return (
    <Section labelledBy="name-heading" tone="forest">
      <h2 id="name-heading" className="text-xl font-semibold">
        Why a butterfly?
      </h2>
      <p className="tbm-heading mt-4 max-w-[22em] font-reading !font-normal">
        The Butterfly Effect reminds us that small actions, repeated over time,
        can create profound and lasting change.
      </p>

      <div className="mt-8 grid gap-x-12 gap-y-6 border-t border-white/30 pt-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-[1fr_1fr_auto]">
        {alsoNamedFor.map((origin) => (
          <div key={origin.title}>
            <h3 className="font-semibold">{origin.title}</h3>
            <p className="tbm-prose mt-1 max-w-[27rem]">{origin.text}</p>
          </div>
        ))}
        <p className="tbm-link-row lg:self-end">
          <TextLink to="/our-story">Read our story</TextLink>
        </p>
      </div>
    </Section>
  );
}
