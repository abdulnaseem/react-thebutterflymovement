import { Helmet } from "react-helmet-async";
import Container from "../../components/layout/Container";
import TextLink from "../../components/common/TextLink";

const links = [
  { label: "Home", to: "/" },
  { label: "Our programmes", to: "/#programmes" },
  { label: "Contact", to: "/contact" },
];

export default function NotFound() {
  return (
    <main className="tbm-site min-h-[70vh] pt-[var(--tbm-header-height)]">
      <Helmet>
        <title>Page not found | The Butterfly Movement</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Container className="py-16 lg:py-24">
        <h1 className="tbm-heading">We can’t find that page</h1>
        <p className="tbm-lead mt-5 max-w-xl">
          It may have moved, or the address may be mistyped. If you need
          something urgently, please contact us.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((link) => (
            <li key={link.to}>
              <TextLink to={link.to}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
