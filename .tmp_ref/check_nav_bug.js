const fs = require("fs");
const s = fs.readFileSync("public/assets/css/style.css", "utf8");
console.log("mobcontact in style.css:");
s.split("\n").forEach((l, i) => {
  if (/mobcontact/i.test(l)) console.log(i + 1 + ": " + l.trim());
});

const h = fs.readFileSync("public/assets/home-body.html", "utf8");
console.log("\noffering links in home-body.html:");
for (const m of h.matchAll(/<a[^>]+href="[^"]*offering[^"]*"[^>]*>[\s\S]*?<\/a>/gi)) {
  console.log(" ", m[0].replace(/\s+/g, " ").slice(0, 140));
}

const hb = h.slice(h.indexOf("<header"), h.indexOf("</header>") + 9);
console.log("\nHeader links in home-body.html:");
for (const m of hb.matchAll(/<a[^>]+href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)) {
  console.log(" ", m[1], "->", m[2].replace(/<[^>]+>/g, "").trim());
}
