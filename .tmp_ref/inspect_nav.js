const fs = require("fs");
const path = require("path");

const home = fs.readFileSync("public/assets/home-body.html", "utf8");
const links = [...home.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: m[1],
  text: m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
}));

console.log("All links in home-body.html:");
const seen = new Set();
for (const l of links) {
  const key = l.href + " | " + l.text;
  if (!seen.has(key)) {
    seen.add(key);
    console.log(" ", l.href, "->", l.text);
  }
}

// Remove Quality and CSR links from all html files
const files = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages").map((f) => path.join("public/assets/pages", f)),
];
for (const f of files) {
  let c = fs.readFileSync(f, "utf8");
  c = c.replace(/<li[^>]*>\s*<a[^>]*href="[^"]*\/(?:quality|csr)\/?"[^>]*>[\s\S]*?<\/a>\s*<\/li>/gi, "");
  c = c.replace(/<a[^>]*href="[^"]*\/(?:quality|csr)\/?"[^>]*>[\s\S]*?<\/a>/gi, "");
  fs.writeFileSync(f, c, "utf8");
}
console.log("\nRemoved Quality and CSR links from", files.length, "files.");
