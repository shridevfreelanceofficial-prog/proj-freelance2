const fs = require("fs");
const path = require("path");

const files = [
  "public/assets/home-body.html",
  "public/assets/js/custom.js",
  "public/assets/css/style.css",
  "public/assets/css/responsive.css",
  ...fs.readdirSync("public/assets/pages").map((f) => path.join("public/assets/pages", f)),
];

const missing = new Set();
for (const f of files) {
  const c = fs.readFileSync(f, "utf8");
  const m = c.match(/\/assets\/[^\s"'<>)]+/g) || [];
  for (const p of m) {
    const clean = p.split("?")[0].split("#")[0];
    if (!fs.existsSync(path.join("public", clean))) {
      missing.add(clean);
    }
  }
}

console.log("Missing local assets (" + missing.size + "):");
for (const x of missing) console.log(" ", x);

// Also check ScrollSmoother config and lottie paths in custom.js
const customJs = fs.readFileSync("public/assets/js/custom.js", "utf8");
const smootherMatch = customJs.match(/ScrollSmoother\.create\([\s\S]{0,400}/);
console.log("\nScrollSmoother config:\n", smootherMatch ? smootherMatch[0] : "not found");
const lottieMatches = customJs.match(/loadAnimation\([\s\S]{0,300}/g) || [];
console.log("\nLottie configs (" + lottieMatches.length + "):");
for (const lm of lottieMatches) console.log("---\n", lm);
