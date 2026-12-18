import Link from "next/link";
import { SITE } from "@/lib/site";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-50 hairline-b bg-bg/95 backdrop-blur print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-serif text-xl font-medium tracking-tight text-ink"
        >
          {SITE.brandName}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {SITE.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center rounded-sm bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Book a Call
          </Link>
        </nav>

        <MobileMenu
          links={SITE.navLinks}
          ctaLabel="Book a Call"
          ctaHref="/contact"
        />
      </div>
    </header>
  );
}
