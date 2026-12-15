const fs = require("fs");
const path = require("path");

const htmlFiles = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages").map((f) => path.join("public/assets/pages", f)),
];

const mojibakeMap = [
  ["\u00e2\u20ac\u2122", "\u2019"], // â€™ -> ’
  ["\u00e2\u20ac\u02dc", "\u2018"], // â€˜ -> ‘
  ["\u00e2\u20ac\u0153", "\u201c"], // â€œ -> “
  ["\u00e2\u20ac\u009d", "\u201d"], // â€\u009d -> ”
  ["\u00e2\u20ac\u201c", "\u2013"], // â€“ -> –
  ["\u00e2\u20ac\u201d", "\u2014"], // â€” -> —
  ["\u00c2\u00a9", "\u00a9"],       // Â© -> ©
  ["\u00c2 ", " "],                 // Â  -> space
];

for (const file of htmlFiles) {
  let text = fs.readFileSync(file, "utf8");
  for (const [bad, good] of mojibakeMap) {
    text = text.split(bad).join(good);
  }
  fs.writeFileSync(file, text, "utf8");
}
console.log("Fixed UTF-8 in", htmlFiles.length, "HTML files.");

// Find all remaining imperialfragrances.com URLs or wp-content references
const allFiles = [
  ...htmlFiles,
  "public/assets/js/custom.js",
  "public/assets/css/style.css",
  "public/assets/css/responsive.css",
];

const found = new Set();
const re = /https?:\/\/www\.imperialfragrances\.com\/[^\s"'<>)]+/g;
for (const file of allFiles) {
  const c = fs.readFileSync(file, "utf8");
  const matches = c.match(re) || [];
  for (const m of matches) found.add(m);
}

console.log("Remaining imperialfragrances.com URLs (" + found.size + "):");
for (const u of found) console.log(" ", u);
