"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const contributions = [
  {
    date: "2026",
    project: "OpenStory",
    status: "Merged",
    title: "Conditional TanStack Query polling",
    description: "Fixed stale video-generation UI state with conditional TanStack Query polling and 5 Vitest tests.",
    tech: ["TypeScript", "React", "TanStack Query", "Vitest"],
    href: "https://github.com/openstory-so/openstory/pull/2025",
    pr: "#2025",
  },
  {
    date: "23 SEP 2026",
    project: "Shep AI",
    status: "Merged",
    title: "Fleet dashboard canvas overlap",
    description: "Resolved fleet dashboard canvas overlap via a Next.js/React header with fallback and 3 Vitest tests.",
    tech: ["TypeScript", "React", "Next.js", "Vitest"],
    href: "https://github.com/shep-ai/shep/pull/891",
    pr: "#891",
  },
  {
    date: "2026",
    project: "Infisical",
    status: "Merged",
    title: "Secret-scanning credential redaction",
    description: "Redacted URL credentials in secret-scanning errors and supported configured GitLab hosts in TypeScript.",
    tech: ["TypeScript", "Security", "GitLab"],
    href: "https://github.com/Infisical/infisical/pull/8471",
    pr: "#8471",
  },
  {
    date: "25 AUG 2026",
    project: "Speech Dispatcher",
    status: "Merged",
    title: "Edge TTS & Bash pipefail fix",
    description: "Added Edge TTS/mpg123 generic support for four-locale neural TTS and fixed Bash pipefail in C.",
    tech: ["C", "Bash", "Linux"],
    href: "https://github.com/brailcom/speechd/pull/1110",
    pr: "#1110",
  },
  {
    date: "25 AUG 2026",
    project: "OpenStory",
    status: "Merged",
    title: "Storybook MSW v3 migration",
    description: "Migrated Storybook MSW integration to v3 and fixed Windows Vite ESM path-resolution issues.",
    tech: ["TypeScript", "Storybook", "MSW", "Vite"],
    href: "https://github.com/openstory-so/openstory/pull/1307",
    pr: "#1307",
  },
  {
    date: "16 OCT 2026",
    project: "OpenStory",
    status: "Merged",
    title: "Sequence location links",
    description: "Added sequence-location to library support with authorization checks, React Query cache invalidation, and test coverage.",
    tech: ["TypeScript", "React", "React Query", "Testing"],
    href: "https://github.com/openstory-so/openstory/pull/2019",
    pr: "#2019",
  },
];

export default function OpenSource() {
  return (
    <section id="open-source" className="relative overflow-hidden bg-background py-12 text-foreground sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 md:px-12 lg:px-20 xl:px-24">
        <div className="mb-8 sm:mb-10">
          <div className="mb-3 flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/45 sm:text-xs">03 / Open Source</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="text-[clamp(2.8rem,6vw,6rem)] font-black uppercase leading-[0.84] tracking-tighter">Open Source</h2>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground/45 sm:text-[10px]">
                <span><strong className="text-foreground">500+</strong> GitHub contributions</span>
                <span><strong className="text-foreground">8+</strong> merged PRs</span>
              </div>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-foreground/45 sm:text-sm">
              Selected contributions, with the change and stack at a glance.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contributions.map((item, index) => (
            <motion.a
              key={`${item.project}-${item.date}-${item.pr}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="group flex min-h-[210px] flex-col rounded-lg border border-border/80 bg-muted/10 p-5 transition-colors duration-300 hover:border-foreground/25 hover:bg-muted/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-foreground/55">{item.date}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-foreground/75">
                  <span className={`h-1.5 w-1.5 rounded-full ${item.status === "Merged" ? "bg-emerald-400" : "bg-amber-300"}`} />
                  {item.status}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/65">{item.project}</span>
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/55 transition-colors group-hover:text-foreground">
                  PR {item.pr} <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>

              <h3 className="mt-2 text-base font-black uppercase leading-snug tracking-tight sm:text-lg">{item.title}</h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-foreground/70">{item.description}</p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {item.tech.map((tech) => (
                  <span key={tech} className="rounded border border-border/80 bg-background/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-foreground/60">{tech}</span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-5 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/50">
          OpenStory · Infisical · Speech Dispatcher · Shep AI
        </div>
      </div>
    </section>
  );
}
