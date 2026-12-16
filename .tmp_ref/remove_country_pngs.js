const fs = require("fs");
const path = require("path");

// 1) Remove all flagcdn.com img tags from all HTML files
const htmlFiles = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join("public/assets/pages", f)),
];

for (const file of htmlFiles) {
  let c = fs.readFileSync(file, "utf8");
  c = c.replace(/<img[^>]*flagcdn\.com[^>]*>/gi, "");
  fs.writeFileSync(file, c, "utf8");
}

// 2) Remove flagcdn.com from custom.js & about-us-scripts.js (stop loading country PNGs!)
for (const jsFile of ["public/assets/js/custom.js", "public/assets/pages/about-us-scripts.js"]) {
  let js = fs.readFileSync(jsFile, "utf8");
  js = js.replace(/https:\/\/flagcdn\.com[^\s"'`]+/g, "");
  // Also prevent createPins from loading flag textures if earthContainer is absent
  js = js.replace(/function createPins\(\)\s*\{[\s\S]*?\n\s*\}/, "function createPins() {}");
  fs.writeFileSync(jsFile, js, "utf8");
}

console.log("Removed all flagcdn.com country PNG requests across HTML and JS files.");
