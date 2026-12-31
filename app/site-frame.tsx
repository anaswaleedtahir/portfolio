import Link from "next/link";
import { emailAddress, links } from "./content";
import { CopyEmail } from "./copy-email";
import { identity } from "./identity/identity";
import { Logo } from "./identity/logo";
import { article } from "./writing/does-my-search-tool-help/article";

export function Header() {
  return (
    <header className="shell flex items-center gap-x-3 py-5 max-sm:flex-wrap max-sm:pt-2 max-sm:pb-0">
      <Link className="flex min-h-11 items-center gap-3" href="/">
        <Logo size={32} />
        <span className="font-semibold">{identity.name}</span>
      </Link>
      <nav aria-label="Site sections" className="ml-auto flex gap-[clamp(10px,3vw,28px)] max-sm:w-full max-sm:justify-between max-sm:gap-0 max-xs:text-label">
        <NavLink href="/#work">Work</NavLink>
        <NavLink href="/#projects">Projects</NavLink>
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
    <Anchor className="flex min-h-11 items-center nav-link" href={href}>
      {children}
    </Anchor>
  );
}

export function Footer() {
  return (
    <footer className="mt-section border-t border-line" id="contact">
      <div
        className="shell grid gap-x-14 gap-y-[18px] py-[clamp(34px,5vw,60px)] text-lead md:grid-cols-[1fr_22rem]"
        data-reveal="text"
      >
        <h2 className="text-section">Get in touch</h2>
        <div className="grid gap-y-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <FooterLink href={links.email}>{emailAddress}</FooterLink>
            <CopyEmail address={emailAddress} />
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <FooterLink href={links.linkedin}>LinkedIn</FooterLink>
            <FooterLink href={links.github}>GitHub</FooterLink>
            <FooterLink href={links.resume}>Résumé</FooterLink>
          </div>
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
