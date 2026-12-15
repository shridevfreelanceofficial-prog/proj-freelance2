const fs = require("fs");

// 1) Fix style.css
let css = fs.readFileSync("public/assets/css/style.css", "utf8");

// Remove the Layer_6 override that made all 6 frames Layer_6
css = css.replace(
  /\/\* Loader use Layer_6\.png \*\/\s*\.loader \.frame-image\s*\{[\s\S]*?\}/,
  ""
);

// Remove back-grass images from style.css
css = css.replace(/background:\s*url\(\.\.\/images\/back-grass1?\.png\)[^;]*;/g, "background: none;");

// Add clean navbar visibility, fixed_btn pill styles, and offering card animations
css += `
/* Clean Frosted Navbar so text is always crisp & visible on every page */
.headerArea {
  background: rgba(255, 255, 255, 0.92) !important;
  backdrop-filter: blur(12px) !important;
  box-shadow: 0 4px 20px rgba(30, 36, 54, 0.08) !important;
}
.headerArea .menunav li a,
.headerArea .menunav li .dropdowntitlle a {
  color: #1E2436 !important;
}
.headerArea .menunav li a:hover {
  color: #2A757B !important;
}

/* Quick WhatsApp & Call Floating Buttons */
.fixed_btn {
  position: fixed !important;
  right: 20px !important;
  bottom: 20px !important;
  z-index: 999 !important;
  width: auto !important;
  height: auto !important;
}
.fixed_btn a {
  width: auto !important;
  height: auto !important;
  min-width: unset !important;
  padding: 10px 18px !important;
  border-radius: 999px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
  white-space: nowrap !important;
  transition: transform 0.25s ease, box-shadow 0.25s ease !important;
}
.fixed_btn a:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35) !important;
}
`;

fs.writeFileSync("public/assets/css/style.css", css, "utf8");

// Remove back-grass-mobile.png from responsive.css
let resp = fs.readFileSync("public/assets/css/responsive.css", "utf8");
resp = resp.replace(/background:\s*url\(\.\.\/images\/back-grass-mobile\.png\)[^;]*;/g, "background: none;");
fs.writeFileSync("public/assets/css/responsive.css", resp, "utf8");

// 2) Fix About Us Founder text colors for white background
let abt = fs.readFileSync("public/assets/pages/about-us.html", "utf8");
abt = abt.replace(
  /<div class="perfume_manufracturerContent">[\s\S]*?<\/div>/i,
  `<div class="perfume_manufracturerContent" style="color:#1E2436;">
                        <span style="display:inline-block;font-size:12px;letter-spacing:0.25em;text-transform:uppercase;color:#2A757B;font-weight:700;margin-bottom:10px;">Founder</span>
                        <h2 style="color:#1E2436;">Shrikesh Shetty</h2>
                        <p style="font-size:16px;color:#2A757B;font-weight:600;margin-bottom:14px;">B.Sc Graduate &bull; MCA Student</p>
                        <p style="color:#475569;font-size:15px;line-height:1.7;">Passionate full-stack developer and founder of ShriDev Freelance, building modern websites, mobile apps, custom software, and AI automation systems.</p>
                        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;">
                            <a href="https://shrikeshshettyportfolio.vercel.app/" target="_blank" rel="noopener noreferrer" style="background:#2A757B;color:#fff;padding:11px 22px;border-radius:999px;font-weight:600;text-decoration:none;">View Portfolio</a>
                            <a href="tel:+917045332855" style="background:#1E2436;color:#fff;padding:11px 22px;border-radius:999px;font-weight:600;text-decoration:none;">Call: 7045332855</a>
                            <a href="https://wa.me/917045332855?text=Hi%20Shrikesh%2C%20I%20visited%20ShriDev%20Freelance%20and%20want%20to%20connect." target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:11px 22px;border-radius:999px;font-weight:600;text-decoration:none;">WhatsApp</a>
                        </div>
                        <p style="margin-top:16px;font-size:14px;color:#1E2436;">Email: <a href="mailto:shridevfreelanceofficial@gmail.com" style="color:#2A757B;font-weight:600;">shridevfreelanceofficial@gmail.com</a></p>
                    </div>`
);
fs.writeFileSync("public/assets/pages/about-us.html", abt, "utf8");

// 3) Add smooth ScrollTrigger card animations to offering.html & custom.js/offer-custom.js
let off = fs.readFileSync("public/assets/pages/offering.html", "utf8");
off = off.replace(/<div class="col-lg-4">/g, '<div class="col-lg-4 offer-anim-card">');
off = off.replace(/<div class="col-lg-6">/g, '<div class="col-lg-6 offer-anim-card">');
fs.writeFileSync("public/assets/pages/offering.html", off, "utf8");

let offerJs = fs.readFileSync("public/assets/js/offer-custom.js", "utf8");
if (!offerJs.includes(".offer-anim-card")) {
  offerJs += `
(function () {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".offer-anim-card").forEach(function (card, idx) {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 0.75,
        delay: (idx % 3) * 0.12,
        ease: "power2.out",
      });
    });
  }
})();
`;
  fs.writeFileSync("public/assets/js/offer-custom.js", offerJs, "utf8");
}

// 4) Ensure custom.js does not lock body overflow or hijack scroll on About Us
let customJs = fs.readFileSync("public/assets/js/custom.js", "utf8");
customJs = customJs.replace("normalizeScroll: true", "normalizeScroll: false");
customJs = customJs.replace(
  /smoother\.scrollTo\("#worldwideID"[\s\S]*?\}\);/g,
  "// natural scroll to worldwideID"
);
fs.writeFileSync("public/assets/js/custom.js", customJs, "utf8");

console.log("Applied all UI, loader, navbar, scroll, and animation fixes!");
