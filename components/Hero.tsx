"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 1.1,
        stagger: 0.18,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-5 overflow-hidden bg-[#0b090a]"
    >
      {/* Desktop Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/images/a-opening-big1.jpeg"
        className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-75 pointer-events-none"
      >
        <source src="/assets/videos/demo.mp4" type="video/mp4" />
      </video>

      {/* Mobile Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/images/a-opening-big1.jpeg"
        className="block md:hidden absolute inset-0 w-full h-full object-cover opacity-75 pointer-events-none"
      >
        <source src="/assets/videos/demo-mob.mp4" type="video/mp4" />
      </video>

      {/* Dark luxury overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-[#0b090a] pointer-events-none" />

      <div className="relative z-10 max-w-[920px] mx-auto">
        <h1 className="hero-stagger font-spectral font-light text-[44px] sm:text-[58px] md:text-[66px] lg:text-[84px] leading-[1.1] text-white tracking-[-0.01em] mb-6">
          Mastering the art of fragrances.
        </h1>
        <h6 className="hero-stagger font-montserrat font-normal text-[14px] md:text-[16px] tracking-[0.22em] uppercase text-[#c7b376]">
          A secret held since 1948.
        </h6>
      </div>

      {/* Scroll down cue */}
      <a
        href="#offerings"
        className="hero-stagger absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[11px] font-montserrat tracking-[0.28em] uppercase text-white/80 hover:text-[#c7b376] transition-colors duration-300"
      >
        <span>SCROLLDOWN</span>
        <img
          src="/assets/images/arrowdown.svg"
          alt="Scroll Down"
          className="w-5 h-5 animate-bounce"
        />
      </a>
    </section>
  );
}
