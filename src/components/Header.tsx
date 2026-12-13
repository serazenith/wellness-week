export interface NavItem {
  href: string;
  label: string;
}

export interface HeaderProps {
  links: NavItem[];
}

export default function Header({ links }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-xl">
      <a
        href="#main"
        className="btn sr-only rounded-full bg-lime px-4 py-2 font-semibold text-bg focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <a href="#welcome" className="btn flex items-center gap-2.5 self-start rounded-lg sm:self-auto">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-[0.6rem] bg-lime text-bg shadow-[0_0_24px_-6px_var(--lime)]"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6">
              <path d="M5 12.5l4.2 4.2L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight">
            Wellness <span className="font-serif text-xl font-normal italic text-lime">Week</span>
          </span>
        </a>

        <nav aria-label="Main">
          <ul className="-mx-3 flex items-center justify-between sm:mx-0 sm:justify-end sm:gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link block rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
