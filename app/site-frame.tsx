import Link from "next/link";
import { links } from "./content";
import { identity } from "./identity/identity";
import { Logo } from "./identity/logo";
import { article } from "./writing/does-my-search-tool-help/article";

export function Header() {
  return (
    <header className="shell flex items-center gap-3 py-5">
      <Link className="flex min-h-11 items-center gap-3" href="/">
        <Logo size={32} />
        <span className="font-semibold max-xs:sr-only">{identity.name}</span>
      </Link>
      <nav aria-label="Site sections" className="ml-auto flex gap-[clamp(10px,3vw,28px)] max-xs:text-label">
        <NavLink href="/#work">Work</NavLink>
        <NavLink href={article.path}>Writing</NavLink>
        <NavLink href="/#experience">Experience</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: string }) {
  // On an unknown address, Next.js would prefetch the missing page for a "#" link.
  const Anchor = href.startsWith("#") ? "a" : Link;

  return (
    <Anchor
      className="flex min-h-11 items-center decoration-1 underline-offset-4 hover:underline"
      href={href}
    >
      {children}
    </Anchor>
  );
}

export function Footer() {
  return (
    <footer className="mt-section border-t border-line" id="contact">
      <div className="shell grid gap-[18px] py-[clamp(34px,5vw,60px)] md:grid-cols-[1fr_auto] md:items-end">
        <h2 className="text-closing">Have a system that needs checking?</h2>
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-lead">
          <FooterLink href={links.email}>Email me</FooterLink>
          <FooterLink href={links.linkedin}>LinkedIn</FooterLink>
          <FooterLink href={links.github}>GitHub</FooterLink>
          <FooterLink href={links.resume}>Résumé</FooterLink>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="inline-flex min-h-11 items-center text-link" href={href}>
      {children}
    </a>
  );
}
