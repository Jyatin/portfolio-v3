"use client";

import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";
import { useGSAP } from "@/app/hooks/useGSAP";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const certifications = [
    {
        title: "Software Engineering Intern — Internship Certificate",
        issuer: "Tata Steel Ltd. · Shavak Nanavati Technical Institute, Jamshedpur",
        detail: "SteelCare PMMS · Full-stack development, backend security, asynchronous notifications, and deployment · Jun–Jul 2026",
        href: "https://drive.google.com/file/d/18Vm_sO2Eu5LD0yWR7w5uXSGsqwNraedO/view?usp=sharing",
    },
    {
        title: "Oracle Java SE 21 Developer Professional (1Z0-830)",
        issuer: "Oracle",
    },
    {
        title: "ReactJS",
        issuer: "Infosys Springboard",
        href: "https://drive.google.com/file/d/1y5mzR8kVSMSUXAd2bzmO4c73DsayqEWf/view?usp=sharing",
    },
    {
        title: "Database Management Systems Part-1",
        issuer: "Infosys Springboard",
        href: "https://drive.google.com/file/d/1Q56_oPv5SutdwEg0Ud9rKsw8Apw4hHRb/view?usp=sharing",
    },
    {
        title: "C++ with OOP",
        issuer: "Cipher Schools",
        href: "https://drive.google.com/file/d/1ySeFrsSg2-PPpAHdvzTrdXJNjEqx9I_Z/view?usp=sharing",
    },
    {
        title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
        issuer: "Oracle",
        href: "https://drive.google.com/file/d/1PwjX0FWZzEICPUjJhWTCdRx2tx5YO5bF/view?usp=sharing",
    },
];

export default function Certifications() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        gsap.from(".certification-item", {
            y: 24,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
            },
        });
    }, []);

    return (
        <section
            ref={sectionRef}
            id="certifications"
            className="relative overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-28"
        >
            <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 md:px-12 lg:px-20 xl:px-24">
                <div className="mb-10 sm:mb-14">
                    <div className="flex items-center gap-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/50 sm:text-xs">
                            09 / Certifications
                        </span>
                        <span className="h-px flex-1 bg-border" />
                    </div>
                    <h2 className="mt-4 text-3xl font-black uppercase leading-[0.95] tracking-tighter text-foreground sm:text-4xl md:text-5xl">
                        Certifications
                    </h2>
                </div>

                <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
                    {certifications.map((certification, index) => (
                        <a
                            key={certification.title}
                            href={certification.href}
                            target={certification.href ? "_blank" : undefined}
                            rel={certification.href ? "noopener noreferrer" : undefined}
                            aria-label={certification.href ? `Open certificate for ${certification.title}` : undefined}
                            className={`certification-item group flex min-h-28 items-start gap-4 bg-background p-5 transition-colors duration-300 hover:bg-muted/30 sm:p-7 ${certification.href ? "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground" : ""}`}
                        >
                            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted/20">
                                <Award className="h-4 w-4 text-foreground/60" aria-hidden />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/50">
                                    {String(index + 1).padStart(2, "0")} / Credential
                                </p>
                                <h3 className="mt-2 text-base font-bold leading-snug tracking-tight sm:text-lg">
                                    {certification.title}
                                </h3>
                                <p className="mt-2 text-sm text-foreground/65">
                                    {certification.issuer}
                                </p>
                                {certification.detail && (
                                    <p className="mt-1 text-xs leading-relaxed text-foreground/55">
                                        {certification.detail}
                                    </p>
                                )}
                            </div>
                            <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-foreground/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground/70" aria-hidden />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
