"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RND_IMAGES = [
  "/assets/uploads/rnd01.png",
  "/assets/uploads/rnd02.png",
  "/assets/uploads/rnd03.png",
  "/assets/uploads/rnd04.png",
  "/assets/uploads/rnd05.png",
];

export default function StorySections() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".story-reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
          y: 36,
          opacity: 0,
          duration: 0.95,
          ease: "power2.out",
        });
      });

      gsap.to(".parallax-moon", {
        scrollTrigger: {
          trigger: "#commitment",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: -45,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Commitment / About Preview Section */}
      <section
        id="commitment"
        className="relative py-28 md:py-36 px-5 bg-[#120d0e] border-t border-white/5 overflow-hidden"
      >
        <img
          src="/assets/images/frame-left.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-0 top-0 h-full opacity-20 object-contain"
        />
        <img
          src="/assets/images/frame-right.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-0 top-0 h-full opacity-20 object-contain"
        />
        <img
          src="/assets/images/moon.png"
          alt=""
          aria-hidden="true"
          className="parallax-moon pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-10 w-44 md:w-64 opacity-25 object-contain"
        />
        <img
          src="/assets/images/gate.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-72 md:w-[420px] opacity-20 object-contain"
        />

        <div className="story-reveal relative z-10 max-w-[920px] mx-auto text-center">
          <h2 className="font-spectral font-normal text-[40px] sm:text-[54px] md:text-[70px] lg:text-[84px] leading-[1.08] text-white mb-7">
            End-to-end commitment. Everlasting bonds.
          </h2>
          <p className="font-montserrat text-[14px] md:text-[16px] leading-[1.75] text-white/80 max-w-[680px] mx-auto mb-10">
            From imagination to product concept development, as a custom perfume
            manufacturer, Imperial Fragrances aims to partner with you
            proactively on your journey to discover impressionable products.
          </p>
          <a href="#footer" className="BtnPrimary learnMore">
            <span>Learn More</span>
            <img
              src="/assets/images/know-more.svg"
              alt=""
              className="w-4 h-4"
            />
          </a>
        </div>
      </section>

      {/* Research & Development Section */}
      <section
        id="rnd"
        className="relative py-28 md:py-36 px-5 bg-[#0b090a] border-t border-white/5 overflow-hidden"
      >
        <div className="story-reveal relative z-10 max-w-[1040px] mx-auto text-center">
          <h2 className="font-spectral font-normal text-[40px] sm:text-[54px] md:text-[70px] lg:text-[84px] leading-[1.08] text-white mb-7">
            Research &amp; development
          </h2>
          <p className="font-montserrat text-[14px] md:text-[16px] leading-[1.75] text-white/80 max-w-[740px] mx-auto mb-14">
            For we believe where curiosity breathes, creativity soars. That is
            why our state-of-the-art laboratories seek to assist our team of
            meticulous minds behind each blend. Our philosophy is to closely
            follow the pulse of global trends, without losing our own
            imagination fragrances. Because to create timeless innovation is not
            just a step in our journey, it’s our signature.
          </p>

          {/* R&D Visual Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {RND_IMAGES.map((src, idx) => (
              <div
                key={src}
                className="group relative h-44 md:h-56 rounded-lg overflow-hidden border border-[#c7b376]/20 bg-[#141011]"
              >
                <img
                  src={src}
                  alt={`R&D Lab ${idx + 1}`}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section
        id="collaboration"
        className="relative py-28 md:py-36 px-5 bg-[#140e10] border-t border-white/5 overflow-hidden"
      >
        <img
          src="/assets/images/LH.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-0 bottom-0 w-40 md:w-72 opacity-25 object-contain"
        />
        <img
          src="/assets/images/RH.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-0 bottom-0 w-40 md:w-72 opacity-25 object-contain"
        />
        <img
          src="/assets/images/people.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-64 md:w-96 opacity-15 object-contain"
        />

        <div className="story-reveal relative z-10 max-w-[920px] mx-auto text-center">
          <h2 className="font-spectral font-normal text-[40px] sm:text-[54px] md:text-[70px] lg:text-[84px] leading-[1.08] text-white mb-7">
            We don’t just make, we collaborate.
          </h2>
          <p className="font-montserrat text-[14px] md:text-[16px] leading-[1.75] text-white/80 max-w-[700px] mx-auto">
            As your trusted fragrance and perfume oil partner, we don’t just
            limit our fragrances to perfumes. By extending the power of our
            essences through different product categories, we are committed to
            driving business transformation at scale.
          </p>
        </div>
      </section>
    </div>
  );
}
