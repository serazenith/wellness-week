export interface FooterProps {
  repoUrl: string;
  author: string;
}

export default function Footer({ repoUrl, author }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-lg font-bold tracking-tight">
            Wellness <span className="font-serif text-xl font-normal italic text-lime">Week</span>
          </p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            A one-week habit tracker. Final project for the Web Design course.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm sm:items-end">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex items-center gap-2 self-start rounded-full border border-line-strong px-4 py-2 font-medium transition-colors hover:border-lime hover:text-lime sm:self-auto"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
            </svg>
            View source on GitHub
          </a>
          <p className="text-subtle">
            © 2026 {author} · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
