"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const OFFERINGS_LINKS = [
  { label: "Fine Fragrances", href: "#offerings" },
  { label: "Home Care", href: "#offerings" },
  { label: "Personal Care", href: "#offerings" },
  { label: "Aromatherapy", href: "#offerings" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`headerArea ${scrolled ? "scrolled" : ""}`}>
      <div className="max-w-[1140px] mx-auto px-5 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#hero" className="flex items-center shrink-0">
          <img
            src="/assets/uploads/logo.svg"
            alt="Imperial Fragrances"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-montserrat tracking-[0.06em] uppercase text-white/90">
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 py-2 hover:text-[#c7b376] transition-colors duration-300 cursor-pointer"
            >
              <span>Our Offerings</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-52">
                <div className="bg-[#141112]/95 backdrop-blur-md border border-[#c7b376]/25 rounded-md py-2 shadow-2xl">
                  {OFFERINGS_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2.5 text-[12px] text-white/85 hover:text-[#c7b376] hover:bg-white/5 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#commitment"
            className="hover:text-[#c7b376] transition-colors duration-300"
          >
            Quality
          </a>
          <a
            href="#rnd"
            className="hover:text-[#c7b376] transition-colors duration-300"
          >
            About Us
          </a>
          <a
            href="#collaboration"
            className="hover:text-[#c7b376] transition-colors duration-300"
          >
            CSR
          </a>
          <a
            href="#footer"
            className="hover:text-[#c7b376] transition-colors duration-300"
          >
            Contact Us
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden text-white p-2 hover:text-[#c7b376] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#141112]/98 backdrop-blur-lg border-t border-white/10 px-6 py-6 space-y-4 text-sm uppercase tracking-wider">
          <div className="space-y-2">
            <p className="text-[#c7b376] font-medium">Our Offerings</p>
            <div className="pl-3 space-y-2 border-l border-[#c7b376]/30">
              {OFFERINGS_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-white/80 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <a
            href="#commitment"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white/90 hover:text-[#c7b376]"
          >
            Quality
          </a>
          <a
            href="#rnd"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white/90 hover:text-[#c7b376]"
          >
            About Us
          </a>
          <a
            href="#collaboration"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white/90 hover:text-[#c7b376]"
          >
            CSR
          </a>
          <a
            href="#footer"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white/90 hover:text-[#c7b376]"
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
