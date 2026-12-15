const fs = require("fs");
const { execSync } = require("child_process");

let c = fs.readFileSync("public/assets/js/custom.js", "utf8");
c = c.replace(/querySelector\(([^)]+)\.addEventListener\(/g, "querySelector($1)?.addEventListener(");
fs.writeFileSync("public/assets/js/custom.js", c, "utf8");

for (const f of [
  "public/assets/js/custom.js",
  "public/assets/js/offer-custom.js",
  "public/assets/js/loader.js",
  "public/assets/home-scripts.js",
  "public/assets/pages/about-us-scripts.js",
  "public/assets/pages/offering-scripts.js",
  "public/assets/pages/contact-us-scripts.js",
]) {
  execSync(`node --check "${f}"`, { stdio: "inherit" });
  console.log("OK:", f);
}
