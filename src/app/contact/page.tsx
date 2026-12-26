"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Plus,
  Send,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

interface SocialMarqueeItem {
  platform: string;
  handle: string;
  href: string;
}

const SOCIAL_ROW_1: SocialMarqueeItem[] = [
  {
    platform: "LinkedIn",
    handle: "@Gourav Garg",
    href: SOCIAL_LINKS.linkedin,
  },
  {
    platform: "GitHub",
    handle: "@Arfazrll",
    href: SOCIAL_LINKS.github,
  },
  {
    platform: "Instagram",
    handle: "@arfazrll09_",
    href: "https://instagram.com/arfazrll09_",
  },
];

const SOCIAL_ROW_2: SocialMarqueeItem[] = [
  {
    platform: "Twitter",
    handle: "@arfazrll",
    href: "https://twitter.com/arfazrll",
  },
  {
    platform: "Discord",
    handle: "@arfazrll",
    href: "https://discord.com/users/arfazrll",
  },
  {
    platform: "Spotify",
    handle: "@Azrll",
    href: "https://open.spotify.com",
  },
];

const FAQ_ITEMS = [
  {
    question: "What services do you offer?",
    answer:
      "I design and engineer end-to-end AI systems (autonomous agents, RAG pipelines, deep learning models) as well as modern full-stack web applications using Next.js, TypeScript, Python, and cloud-native infrastructure.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "Focused prototypes, landing experiences, or AI proof-of-concepts typically ship in 1–2 weeks. Full-scale SaaS platforms or custom multi-agent systems usually take 4–8 weeks depending on scope and integrations.",
  },
  {
    question: "Are you available for freelance or full-time roles?",
    answer:
      "Yes — I am currently open to select freelance collaborations, technical consulting, and impactful AI / Software Engineering opportunities.",
  },
  {
    question: "How do you approach AI & software architecture?",
    answer:
      "I prioritize reliability, observability, and clean abstractions. Every AI workflow is paired with deterministic guardrails, strict typing, and measurable evaluation metrics before production.",
  },
  {
    question: "How can we start working together?",
    answer:
      "Fill out the contact form above with your project goals, timeline, and context — or reach out directly via LinkedIn or email. I typically respond within 24 hours.",
  },
];

export default function ContactPage() {
  const { t } = useApp();
  const { content } = useContent();
  const { profile } = content;
  const socialRow1: SocialMarqueeItem[] = [
    {
      platform: "LinkedIn",
      handle: `@${profile.name}`,
      href: profile.linkedinUrl,
    },
    {
      platform: "GitHub",
      handle: `@${profile.githubUrl.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, "") || "github"}`,
      href: profile.githubUrl,
    },
    {
      platform: "Instagram",
      handle: `@${profile.instagramUrl.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "") || "instagram"}`,
      href: profile.instagramUrl,
    },
  ];
  const socialRow2: SocialMarqueeItem[] = [
    {
      platform: "X / Twitter",
      handle: `@${profile.xUrl.replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//, "").replace(/\/$/, "") || "ntgourav"}`,
      href: profile.xUrl,
    },
    {
      platform: "Discord",
      handle: profile.discordHandle || "510432",
      href: "https://discord.com/users/",
    },
    {
      platform: "Spotify",
      handle: `@${profile.name}`,
      href: profile.spotifyUrl,
    },
  ];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      <Navbar />

      <main className="pt-20">
        {/* Top Scrolling Marquees */}
        <section className="overflow-hidden border-y border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-[#09090d]">
          <div className="border-b border-zinc-200 py-4 dark:border-white/10">
            <div className="animate-marquee-left">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className="mx-6 inline-flex items-center gap-6 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white md:text-4xl"
                >
                  <span>Let&apos;s Build Something Amazing</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              ))}
            </div>
          </div>

          <div className="py-3">
            <div className="animate-marquee-right">
              {Array.from({ length: 10 }).map((_, idx) => (
                <span
                  key={idx}
                  className="mx-6 inline-flex items-center gap-4 font-mono-code text-xs uppercase tracking-[0.28em] text-zinc-600 dark:text-zinc-400"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Available for Freelance</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Dual Continuous Social Connect Marquees */}
        <section className="overflow-hidden border-b border-zinc-200 py-14 dark:border-white/10">
          <div className="mx-auto mb-8 max-w-7xl px-6 md:px-12">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              {t("Social Connect", "Koneksi Sosial")}
            </p>
          </div>

          <div className="space-y-4">
            {/* Row 1 */}
            <div className="overflow-hidden">
              <div className="animate-marquee-left hover:[animation-play-state:paused]">
                {[
                  ...socialRow1,
                  ...socialRow1,
                  ...socialRow1,
                  ...socialRow1,
                ].map((item, idx) => (
                  <a
                    key={`r1-${idx}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mx-2.5 flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-4 transition-all hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
                  >
                    <div>
                      <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300 dark:text-zinc-400 dark:group-hover:text-zinc-600">
                        {item.platform}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tracking-tight md:text-base">
                        {item.platform} {item.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>

            {/* Row 2 */}
            <div className="overflow-hidden">
              <div className="animate-marquee-right hover:[animation-play-state:paused]">
                {[
                  ...socialRow2,
                  ...socialRow2,
                  ...socialRow2,
                  ...socialRow2,
                ].map((item, idx) => (
                  <a
                    key={`r2-${idx}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mx-2.5 flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-4 transition-all hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
                  >
                    <div>
                      <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300 dark:text-zinc-400 dark:group-hover:text-zinc-600">
                        {item.platform}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tracking-tight md:text-base">
                        {item.platform} {item.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="border-b border-zinc-200 px-6 py-24 dark:border-white/10 md:px-12">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12">
              <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl">
                LET&apos;S TALK
              </h2>
              <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400 md:text-lg">
                Have an idea? Let&apos;s build something extraordinary together.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-8 md:p-10"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-emerald-500" />
                  <div>
                    <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                      Transmission Received
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                      Thank you, {name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      Your message regarding{" "}
                      <span className="font-semibold text-zinc-950 dark:text-white">
                        &ldquo;{subject}&rdquo;
                      </span>{" "}
                      has been recorded. I will get back to you at{" "}
                      <span className="font-mono-code text-zinc-950 dark:text-white">
                        {email}
                      </span>{" "}
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 rounded-full border border-zinc-300 px-5 py-2.5 font-mono-code text-xs uppercase tracking-wider text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-black"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3.5 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:focus:border-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400"
                    >
                      YOUR EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3.5 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:focus:border-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400"
                  >
                    SUBJECT *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI Agent Architecture / Full-Stack Collaboration"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3.5 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400"
                  >
                    TELL ME ABOUT YOUR PROJECT... *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, and what we are building..."
                    className="w-full resize-none rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3.5 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:focus:border-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 rounded-full bg-zinc-950 px-8 py-4 font-mono-code text-xs uppercase tracking-[0.2em] text-white transition-all hover:opacity-85 dark:bg-white dark:text-black"
                >
                  <span>SEND MESSAGE</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12">
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white md:text-4xl">
                {t("Frequently Asked Questions", "Pertanyaan yang Sering Diajukan")}
              </h2>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-white/10 dark:border-white/10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                    >
                      <span className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white md:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 transition-transform duration-300 dark:border-white/15 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
