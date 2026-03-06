"use client";

import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useRef } from 'react';

const HeroSection = () => {
  const imageRef = useRef();

  useEffect(() => {
    const imageElement = imageRef.current;
    if (!imageElement) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("hero-image-scrolled");
      } else {
        imageElement.classList.remove("hero-image-scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden px-4 pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(147,51,234,0.18),_transparent_55%)]" />
      <div className="container mx-auto flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:text-left">
        <div className="flex-1 space-y-6">
          <h1 className="gradient-title text-4xl leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
            Manage your finances
            <br className="hidden md:block" />
            <span className="block">with intelligence</span>
          </h1>
          <p className="text-base text-muted-foreground md:text-lg lg:text-xl max-w-xl mx-auto md:mx-0">
            An AI‑powered financial management platform that helps you track,
            analyze and optimize your spending with real‑time insights.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
            <Link href="/dashboard">
              <Button size="lg" className="w-full sm:w-auto px-8">
                Get started
              </Button>
            </Link>
            <Link href="/watchdemo.mp4">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto px-8 border-blue-200 bg-background/80 hover:bg-blue-50"
              >
                Watch demo
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-6 w-full max-w-xl md:mt-0 md:max-w-lg lg:max-w-xl">
          <div className="hero-image-wrapper">
            <div
              ref={imageRef}
              className="hero-image glass-card rounded-2xl border border-white/40 shadow-2xl"
            >
              <Image
                src="/banner.jpeg"
                width={1280}
                height={720}
                alt="FinanSmartz dashboard preview"
                className="h-full w-full rounded-2xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;