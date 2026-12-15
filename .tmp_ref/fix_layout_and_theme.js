const fs = require("fs");

// 1) Fix style.css:
//    - Remove blank space below Services (.sectionWrapper / .offeringsec)
//    - Orange Our Work (.reserchDevelopment) + 3-step scroll animation
//    - Prevent About Us sections (.theLegend, .perfume_manufracturer, .worldwide) from overlapping
//    - Theme Contact Form (.contact-frm-sec) in #2A757B & #1E2436
let css = fs.readFileSync("public/assets/css/style.css", "utf8");

css += `
/* Fix blank gap below Services on Homepage */
.outerWrapper, .sectionWrapper {
  min-height: auto !important;
  padding-bottom: 0 !important;
  margin-bottom: 0 !important;
}
.offeringsec {
  padding-bottom: 80px !important;
  min-height: auto !important;
}

/* Our Work (formerly Research & Development) Orange Theme */
.reserchDevelopment,
.reserchDevelopment.secnew {
  background: linear-gradient(135deg, #ea6a1f 0%, #c84e0f 100%) !important;
  padding-top: 90px !important;
  padding-bottom: 100px !important;
  margin-top: 0 !important;
  position: relative !important;
  z-index: 3 !important;
}
.reserchDevelopment .videocontrolBg {
  display: none !important;
}
.reserchDevelopment .sectionTitle h2,
.reserchDevelopment .textscrollsecPara p,
.reserchDevelopment .textscrollsecPara span {
  color: #ffffff !important;
}

/* About Us clean non-overlapping section stacking */
.theLegend {
  position: relative !important;
  z-index: 5 !important;
  background: #141c1f !important;
  min-height: 100vh !important;
  overflow: hidden !important;
}
.theLegend h1 {
  color: #ffffff !important;
}
.perfume_manufracturer {
  position: relative !important;
  z-index: 4 !important;
  background: #ffffff !important;
  margin-top: 0 !important;
  padding: 90px 0 !important;
}
.worldwide {
  position: relative !important;
  z-index: 3 !important;
  background: #0d161a !important;
  margin-top: 0 !important;
  padding: 90px 0 60px !important;
}
.country {
  position: relative !important;
  z-index: 3 !important;
  background: #0d161a !important;
  padding: 30px 0 70px !important;
}

/* Contact Page Form in #2A757B / #1E2436 Theme */
.contact-frm-sec {
  background: linear-gradient(160deg, #f4fbf9 0%, #e6f4f1 100%) !important;
  color: #1E2436 !important;
}
.contact-frm-sec .contact-frm-wrapper,
.contact-frm-sec form {
  background: #ffffff !important;
  border: 1px solid rgba(42, 117, 123, 0.25) !important;
  border-radius: 18px !important;
  padding: 36px !important;
  box-shadow: 0 20px 50px rgba(30, 36, 54, 0.08) !important;
}
.contact-frm-sec input,
.contact-frm-sec textarea,
.contact-frm-sec select {
  border: 1px solid rgba(30, 36, 54, 0.2) !important;
  border-radius: 10px !important;
  color: #1E2436 !important;
  background: #f9fcfb !important;
}
.contact-frm-sec input:focus,
.contact-frm-sec textarea:focus,
.contact-frm-sec select:focus {
  border-color: #2A757B !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(42, 117, 123, 0.16) !important;
}
.contact-frm-sec button[type="submit"],
.contact-frm-sec .BtnPrimary {
  background: #2A757B !important;
  color: #ffffff !important;
  border-radius: 999px !important;
  border: none !important;
}
.contact-frm-sec button[type="submit"]:hover,
.contact-frm-sec .BtnPrimary:hover {
  background: #1E2436 !important;
}
`;

fs.writeFileSync("public/assets/css/style.css", css, "utf8");

// 2) Add clean 3-step scroll animation for Our Work in custom.js:
//    Step 1: "Our Work" heading -> Step 2: Project images -> Step 3: Text slides up
let customJs = fs.readFileSync("public/assets/js/custom.js", "utf8");
if (!customJs.includes("ourWork3Step")) {
  customJs += `
// ourWork3Step: 1) Our Work heading -> 2) Images -> 3) Text slides up
(function () {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  const rndSec = document.querySelector(".reserchDevelopment");
  if (!rndSec) return;

  const titleEl = rndSec.querySelector(".sectionTitle h2, h2");
  const imgWrap = rndSec.querySelector(".rndsecWrapOuter");
  const paraEl = rndSec.querySelector(".textscrollsecPara");

  if (titleEl) {
    gsap.from(titleEl, {
      scrollTrigger: { trigger: rndSec, start: "top 80%" },
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    });
  }
  if (imgWrap) {
    gsap.from(imgWrap, {
      scrollTrigger: { trigger: imgWrap, start: "top 75%" },
      scale: 0.9,
      opacity: 0,
      duration: 0.85,
      ease: "power2.out",
    });
  }
  if (paraEl) {
    gsap.from(paraEl, {
      scrollTrigger: { trigger: paraEl, start: "top 75%" },
      y: 70,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  }
})();
`;
  fs.writeFileSync("public/assets/js/custom.js", customJs, "utf8");
}

console.log("Fixed About Us stacking, Homepage Our Work orange + 3-step scroll, and Contact theme!");
