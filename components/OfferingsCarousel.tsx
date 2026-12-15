"use client";

import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";
import "swiper/css/navigation";

gsap.registerPlugin(ScrollTrigger);

const OFFERINGS = [
  {
    title: "Personal Care",
    image: "/assets/uploads/Personal-Care.png",
  },
  {
    title: "Air Care",
    image: "/assets/images/flower.png",
  },
  {
    title: "Home Care",
    image: "/assets/images/topleftflower1.png",
  },
  {
    title: "Fine Fragrances",
    image: "/assets/uploads/Fine-Fragrances.png",
  },
  {
    title: "Aromatherapy",
    image: "/assets/uploads/aromatherapy.svg",
  },
];

export default function OfferingsCarousel() {
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".offerings-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="offerings"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-5 bg-[#0f0c0d] border-t border-white/5 overflow-hidden"
    >
      {/* Background texture */}
      <img
        src="/assets/images/offeringbg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto">
        <div className="offerings-reveal text-center mb-14 md:mb-16">
          <h2 className="font-spectral font-normal text-[44px] md:text-[70px] lg:text-[84px] leading-[1.08] text-white mb-5">
            Offerings
          </h2>
          <h6 className="font-montserrat text-[11px] md:text-[13px] tracking-[0.42em] uppercase text-[#c7b376]/90">
            The top holds delight. The base lingers. The heart
          </h6>
        </div>

        <div className="offerings-reveal relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-4"
          >
            {OFFERINGS.map((item) => (
              <SwiperSlide key={item.title}>
                <div className="group relative h-[380px] md:h-[430px] rounded-lg overflow-hidden border border-[#c7b376]/25 bg-[#161113] flex flex-col justify-end p-8 transition-all duration-500 hover:border-[#c7b376]/70 hover:-translate-y-1">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <h5 className="font-spectral text-[28px] md:text-[32px] font-normal text-white group-hover:text-[#c7b376] transition-colors duration-300">
                      {item.title}
                    </h5>
                    <img
                      src="/assets/images/explr-btn.svg"
                      alt="Explore"
                      className="w-8 h-8 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Prev / Next Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#c7b376] transition-colors duration-300 cursor-pointer"
            >
              <img
                src="/assets/images/Arrowprev.svg"
                alt="Previous"
                className="w-4 h-4"
              />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-[#c7b376] transition-colors duration-300 cursor-pointer"
            >
              <img
                src="/assets/images/Arrownext.svg"
                alt="Next"
                className="w-4 h-4"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
