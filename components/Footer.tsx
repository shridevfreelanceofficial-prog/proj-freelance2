import React from "react";

const OFFERINGS = [
  "Fine Fragrances",
  "Aromatherapy",
  "Personal Care",
  "Air Care",
  "Home Care",
];

const KNOW_US = [
  { label: "Quality", href: "#commitment" },
  { label: "About Us", href: "#rnd" },
  { label: "Contact Us", href: "#footer" },
  { label: "Career", href: "#footer" },
  { label: "Privacy Policy", href: "#footer" },
];

const SOCIALS = [
  { icon: "/assets/uploads/f1.svg", label: "Social 1" },
  { icon: "/assets/uploads/f2.svg", label: "Social 2" },
  { icon: "/assets/uploads/f3.svg", label: "Social 3" },
  { icon: "/assets/uploads/f4.svg", label: "Social 4" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-[#090708] border-t border-[#c7b376]/20 pt-20 pb-10 px-5 overflow-hidden"
    >
      {/* Decorative Floral Images */}
      <img
        src="/assets/images/footerFlower-back.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 bottom-0 w-64 md:w-96 opacity-25 object-contain"
      />
      <img
        src="/assets/images/footer-flowefront-01.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 bottom-0 w-48 md:w-72 opacity-25 object-contain"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          {/* Our Offerings */}
          <div>
            <h4 className="font-spectral text-[22px] text-[#c7b376] mb-5">
              Our Offerings
            </h4>
            <ul className="space-y-3 text-[13px] text-white/75">
              {OFFERINGS.map((item) => (
                <li key={item}>
                  <a
                    href="#offerings"
                    className="hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Know Us */}
          <div>
            <h4 className="font-spectral text-[22px] text-[#c7b376] mb-5">
              Know Us
            </h4>
            <ul className="space-y-3 text-[13px] text-white/75">
              {KNOW_US.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-spectral text-[22px] text-[#c7b376] mb-5">
              Socials
            </h4>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#footer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-[#c7b376] transition-colors duration-300"
                >
                  <img src={s.icon} alt={s.label} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Download Brochure */}
          <div>
            <h4 className="font-spectral text-[22px] text-[#c7b376] mb-5">
              Download Brochure
            </h4>
            <p className="text-[13px] leading-[1.7] text-white/70 mb-6">
              Discover the essence of luxury with Imperial fragrances. Download
              our exclusive brochure to explore our exquisite range of scents,
              crafted with passion and precision.
            </p>
            <a href="#footer" className="BtnPrimary">
              <img
                src="/assets/images/file_download.svg"
                alt=""
                className="w-4 h-4"
              />
              <span>Download</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[12px] text-white/60">
          <p>© 2026 Imperial Fragrances &amp; Flavours Pvt. Ltd.</p>
          <div className="flex items-center gap-6">
            <img
              src="/assets/uploads/Group-1.svg"
              alt="Imperial Mark"
              className="h-8 w-auto opacity-85"
            />
            <img
              src="/assets/uploads/footerlogo.png"
              alt="Imperial Fragrances Footer Logo"
              className="h-9 w-auto opacity-90"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
