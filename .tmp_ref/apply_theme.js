const fs = require("fs");
const path = require("path");

const cssDir = "public/assets/css";
for (const file of fs.readdirSync(cssDir)) {
  const full = path.join(cssDir, file);
  let css = fs.readFileSync(full, "utf8");
  css = css.replace(/#bc2130/gi, "#2A757B");
  css = css.replace(/#7d141f/gi, "#1f585d");
  css = css.replace(/#c7b376/gi, "#48b8c0");
  css = css.replace(/#8b1a24/gi, "#225e63");
  css = css.replace(/#a31c29/gi, "#2A757B");
  css = css.replace(/rgba\(\s*188\s*,\s*33\s*,\s*48/g, "rgba(42, 117, 123");
  css = css.replace(/rgba\(\s*199\s*,\s*179\s*,\s*118/g, "rgba(72, 184, 192");
  fs.writeFileSync(full, css, "utf8");
}

// Append clean ShriDev Freelance wordmark & loader 4-line #2A757B animation styles to style.css
const extraCss = `
/* ShriDev Freelance Brand & Loader Overrides */
.shridev-brand-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.shridev-brand-wrap img {
  height: 40px;
  width: auto;
  object-fit: contain;
}
.shridev-wordmark {
  font-family: var(--spectral), "Spectral", serif;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
}
.shridev-wordmark .c-dark { color: #1E2436; }
.shridev-wordmark .c-teal { color: #2A757B; }

#pageLoader {
  position: fixed;
  inset: 0;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
}
.shridev-loader-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}
.shridev-loader-box img {
  width: 92px;
  height: 92px;
  object-fit: contain;
  animation: shridevPulse 1.6s ease-in-out infinite;
}
.shridev-loader-lines {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  width: 160px;
}
.shridev-loader-lines span {
  display: block;
  height: 3px;
  border-radius: 999px;
  background: #2A757B;
  animation: shridevLineWave 1.3s ease-in-out infinite;
}
.shridev-loader-lines span:nth-child(1) { width: 100%; animation-delay: 0s; }
.shridev-loader-lines span:nth-child(2) { width: 78%; animation-delay: 0.15s; }
.shridev-loader-lines span:nth-child(3) { width: 56%; animation-delay: 0.3s; }
.shridev-loader-lines span:nth-child(4) { width: 34%; animation-delay: 0.45s; }

@keyframes shridevLineWave {
  0%, 100% { transform: scaleX(0.45); opacity: 0.45; }
  50% { transform: scaleX(1); opacity: 1; }
}
@keyframes shridevPulse {
  0%, 100% { transform: scale(0.95); }
  50% { transform: scale(1.04); }
}

/* Hero 4 Floating Corner Cards */
.hero-shridev-grid {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url('/assets/images/hero-section/Emerald Archway at Mountain Sunrise.png') center center / cover no-repeat;
  overflow: hidden;
  padding: 110px 24px 70px;
}
.hero-shridev-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 45%, rgba(10, 26, 30, 0.35), rgba(8, 16, 20, 0.78));
  pointer-events: none;
}
.hero-corner-card {
  position: absolute;
  width: 240px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(72, 184, 192, 0.45);
  background: rgba(12, 24, 28, 0.72);
  backdrop-filter: blur(10px);
  box-shadow: 0 18px 40px rgba(0,0,0,0.45);
  z-index: 3;
  transition: transform 0.4s ease, border-color 0.4s ease;
}
.hero-corner-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #48b8c0;
}
.hero-corner-card img {
  width: 100%;
  height: 132px;
  object-fit: cover;
  display: block;
}
.hero-corner-card .hc-label {
  padding: 10px 14px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.03em;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.hc-lt { top: 18%; left: 3%; }
.hc-lb { bottom: 16%; left: 3%; }
.hc-rt { top: 18%; right: 3%; }
.hc-rb { bottom: 16%; right: 3%; }

@media (max-width: 1100px) {
  .hero-corner-card { width: 185px; }
  .hero-corner-card img { height: 100px; }
}
@media (max-width: 767px) {
  .hero-corner-card {
    position: static;
    width: 100%;
    max-width: 320px;
    margin: 10px auto;
  }
}
`;

fs.appendFileSync(path.join(cssDir, "style.css"), extraCss, "utf8");
console.log("Updated all CSS files to #2A757B theme + ShriDev styles.");
