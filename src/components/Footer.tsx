import { SITE_CONFIG } from "../config/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-ice/10 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-ice/45 sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.shortName}</p>
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="transition-colors hover:text-ice/80"
        >
          {SITE_CONFIG.email}
        </a>
      </Container>
    </footer>
  );
}
