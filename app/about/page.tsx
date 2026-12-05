import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Eyebrow } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { documentation, education, languages, software } from "@/data/cv";
import { site } from "@/data/site";
import { AboutPortrait } from "@/components/about-portrait";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Aayesha Kohli — education, software proficiency, languages and documentation work.",
};

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      as="section"
      className="grid gap-6 border-t border-primary pt-8 md:grid-cols-12"
    >
      <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-primary md:col-span-4">
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-28">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <AboutPortrait />
        </div>
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Eyebrow>About</Eyebrow>
          <h1 className="font-sans text-6xl font-light leading-[0.9] tracking-[0.06em] text-primary md:text-8xl">
            Aayesha{" "}
            <span className="font-sans not-italic normal-case tracking-normal text-rose">
              Kohli
            </span>
          </h1>
          <p className="max-w-2xl text-pretty font-serif text-2xl font-light leading-snug text-foreground md:text-3xl">
            {site.about}
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 pb-28 md:px-10">
        <Block title="Education">
          <ul className="flex flex-col">
            {education.map((e) => (
              <li
                key={e.school}
                className="flex flex-col gap-1 border-b border-border py-5 first:pt-0 md:flex-row md:items-baseline md:justify-between"
              >
                <div>
                  <p className="font-serif text-2xl text-foreground">
                    {e.school}
                  </p>
                  <p className="text-sm text-muted-foreground">{e.place}</p>
                </div>
                <p className="text-xs uppercase tracking-[0.25em] tabular-nums text-primary">
                  {e.years}
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Software proficiency">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {software.map((g) => (
              <div key={g.group} className="flex flex-col gap-3">
                <p className="text-[11px] uppercase tracking-[0.25em] text-rose">
                  {g.group}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {g.tools.map((t) => (
                    <li
                      key={t}
                      className="border border-primary/40 px-3 py-1.5 text-sm text-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Language">
          <p className="font-serif text-3xl font-light text-foreground">
            {languages.join(" · ")}
          </p>
        </Block>

        <Block title="Documentation">
          <ul className="flex flex-col gap-4">
            {documentation.map((d) => (
              <li
                key={d}
                className="font-serif text-2xl font-light text-foreground"
              >
                {d}
              </li>
            ))}
          </ul>
          <a
            href={site.magazineUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 border-b border-primary pb-1 text-xs font-medium uppercase tracking-[0.25em] text-primary"
          >
            Heritage walk — view magazine{" "}
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        </Block>

        <Reveal className="flex flex-col gap-6 bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
          <p className="font-serif text-3xl font-light">
            Workshops, competitions & prizes
          </p>
          <Link
            href="/achievements"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-accent hover:text-primary-foreground"
          >
            View timeline <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
