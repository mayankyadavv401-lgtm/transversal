"use client";
import React from "react";

export default function ComingSoon({ title = "Coming soon" }: { title?: string }) {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
        <span className="inline-block h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
        In progress
      </div>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-white">{title}</h1>
      <p className="mt-3 text-slate-400">
        We’re building this section right now. Check back soon for updates.
      </p>
    </section>
  );
}
