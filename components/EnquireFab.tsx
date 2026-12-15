import React from "react";

export default function EnquireFab() {
  return (
    <a
      href="#footer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-[#bc2130] hover:bg-[#7d141f] text-white px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:-translate-y-1 text-[12px] font-montserrat font-medium tracking-[0.08em] uppercase"
    >
      <img
        src="/assets/images/question_answer.svg"
        alt=""
        className="w-4 h-4 brightness-0 invert"
      />
      <span>Enquire Now</span>
    </a>
  );
}
