import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer hairline-t bg-bg print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-medium text-ink">
            {SITE.brandName}
          </p>
          <p className="mt-2 text-sm text-muted">{SITE.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            {SITE.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="text-muted transition-colors hover:text-ink"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="text-sm">
          <ul className="space-y-2">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="text-muted transition-colors hover:text-ink"
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="hairline-t">
        <p className="mx-auto max-w-6xl px-6 py-5 text-xs text-muted">
          &copy; {SITE.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
