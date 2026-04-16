"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import landingImg from "@/images/landingImg.png"

const stats = [
  { value: "320+", label: "Curated brands" },
  { value: "48h",  label: "Express delivery" },
  { value: "4.9",  label: "Customer rating" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">

      {/* ── Background image ── */}
      <Image
        src={landingImg}
        alt="Fashion collection showcase"
        fill
        className="object-cover object-center" 
        priority
      />

      {/* ── Dark overlay with gradient for better readability ── */}
      <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

      {/* ── Content ── */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center md:px-16 lg:px-24">

        {/* Badge */}
        <div className="mb-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
          What’s New
          <span className="ml-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-amber-950 uppercase tracking-wide">
            Shop Now
          </span>
        </div>

        {/* Eyebrow */}
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/70">
          Smart shopping starts here
        </p>

        {/* Headline */}
        <h1 className="font-serif max-w-4xl text-5xl font-normal leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
          Fill your cart with what you love
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
Discover thousands of products at Buytique, from everyday essentials to unique finds you’ll absolutely love.        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-white px-8 text-base font-medium text-stone-900 transition-transform hover:scale-105 hover:bg-black hover:text-white"
          >
            <Link href="/products">
              Shop the collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-white/40 bg-white/10 px-8 text-base font-medium text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-white/20 hover:text-white"
          >
            <Link href="/brands">Explore brands</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 flex w-full max-w-3xl flex-wrap justify-center gap-10 border-t border-white/20 pt-10 md:gap-16">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <p className="font-serif text-4xl font-normal text-white md:text-5xl">
                {value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/60">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">Scroll</span>
        <div className="h-12 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </div>

    </section>
  );
}