import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div id="top">
      <Header variant="detail" />
      <main id="main" className="mx-auto flex min-h-[70svh] w-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
        <p className="font-display text-sm font-semibold text-accent">404</p>
        <h1 className="mt-3 text-5xl font-semibold sm:text-6xl">This page doesn&apos;t exist</h1>
        <p className="mt-5 max-w-[50ch] text-lg text-muted">
          The link may be out of date, or the address was mistyped. The home page has everything on this site.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/">Go to the home page</LinkButton>
          <LinkButton href="/#work" variant="secondary">
            See selected work
          </LinkButton>
        </div>
      </main>
      <Footer onHome={false} />
    </div>
  );
}
