const fs = require("fs");
const path = require("path");

const htmlFiles = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join("public/assets/pages", f)),
];

for (const file of htmlFiles) {
  let c = fs.readFileSync(file, "utf8");
  if (!c.includes("/our-projects")) {
    c = c.replace(
      /<li([^>]*)>\s*<a href="\/about-us"([^>]*)>([\s\S]*?)<\/a>\s*<\/li>/gi,
      `<li$1><a href="/our-projects"><span>Our Projects</span></a></li>\n<li$1><a href="/about-us"$2>$3</a></li>`
    );
  }
  fs.writeFileSync(file, c, "utf8");
}
console.log("Added Our Projects link to Header & Footer across", htmlFiles.length, "files.");
