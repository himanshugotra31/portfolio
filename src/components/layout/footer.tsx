import { nav, site } from "@/config/site.config";
import { istYear } from "@/lib/date";
import { BackToTop } from "./back-to-top";
import { CurrentYear } from "./current-year";

export function Footer({ onHome = true }: { onHome?: boolean }) {
  // Year in IST, worked out at build time and refreshed in the browser (see current-year.tsx).
  const buildYear = istYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[88rem] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-muted">
          <p className="font-medium text-ink">{site.name}</p>
          <p>
            {site.title}, {site.location}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={onHome ? item.href : `/${item.href}`} className="hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-subtle">
          <a href={`mailto:${site.email}`} className="hover:text-ink">
            {site.email}
          </a>
          <span className="sr-only">. </span>
          <span className="block">
            © <CurrentYear initialYear={buildYear} /> {site.name}
          </span>
        </p>
      </div>
      <BackToTop />
    </footer>
  );
}
