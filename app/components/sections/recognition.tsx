"use client";

import {
    BriefcaseBusiness,
    Code2,
    Flame,
    GitPullRequest,
} from "lucide-react";
import MilestoneCard from "../milestone-card";

const milestones = [
    {
        icon: Code2,
        year: "2026",
        category: "Problem Solving",
        title: "300+ LeetCode & 5★ C++",
        description:
            "Solved 300+ problems on LeetCode and achieved a 5-Star Gold rating in C++ on HackerRank",
        iconClassName: "text-yellow-300",
    },
    {
        icon: Flame,
        year: "2026",
        category: "Leadership",
        title: "AWS Student Builder Group",
        description:
            "Lead Platform Engineer at LPU — led an 80+ member team, supported 1,000+ registrations, and organized 10+ events",
        iconClassName: "text-orange-300",
    },
    {
        icon: GitPullRequest,
        year: "2026",
        category: "Open Source",
        title: "Merged Open-Source PRs",
        description:
            "Contributed fixes, features, and Vitest suites across OpenStory, Shep AI, Infisical, and Speech Dispatcher",
        iconClassName: "text-purple-300",
    },
    {
        icon: BriefcaseBusiness,
        year: "2026",
        category: "Software Engineering",
        title: "Software Engineering Intern",
        description:
            "KaHo Technologies — built on-device face-matching, parent–teacher messaging, and workflows across 34 screens",
        iconClassName: "text-cyan-300",
    },
];

export default function Recognition() {
    return (
        <section
            id="recognition"
            className="relative overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-28"
        >
            <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 md:px-12 lg:px-20 xl:px-24">
                <div className="mb-10 sm:mb-14">
                    <div className="mb-3 flex items-center gap-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/45 sm:text-xs">
                            05 / Recognition
                        </span>
                        <span className="h-px flex-1 bg-border" />
                    </div>

                    <h2 className="text-[clamp(2.8rem,7vw,7rem)] font-black uppercase leading-[0.85] tracking-tighter">
                        Recognition
                        <br />
                        &amp; Milestones
                    </h2>

                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/45 sm:text-base">
                        A focused record of problem solving, consistency, open-source contribution, and production engineering.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {milestones.map((milestone) => (
                        <MilestoneCard key={milestone.title} {...milestone} />
                    ))}
                </div>
            </div>
        </section>
    );
}
