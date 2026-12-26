"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, EyeOff } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SectionDisabledNotice({
  title = "Section Currently Paused",
  description = "This section is currently turned off in the Admin Panel. Enable it anytime to make it visible again.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#050507] text-zinc-950 dark:text-white">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 dark:border-white/15 bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-300 mb-6">
          <EyeOff className="w-6 h-6" />
        </div>
        <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
          Section Paused
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-3 max-w-md text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {description}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-6 py-3 font-mono-code text-xs font-semibold uppercase tracking-wider hover:scale-[1.03] transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
