const fs = require("fs");

const off = fs.readFileSync("public/assets/pages/offering.html", "utf8");
console.log("=== OFFERING SECTIONS ===");
for (const m of off.matchAll(/<(?:section|div)[^>]*class="([^"]*(?:sec|bg|slider|offer|key|perfume)[^"]*)"/gi)) {
  console.log(" ", m[1]);
}

const abt = fs.readFileSync("public/assets/pages/about-us.html", "utf8");
console.log("\n=== ABOUT US SECTIONS ===");
for (const m of abt.matchAll(/<section[^>]*class="([^"]*)"/gi)) {
  console.log(" ", m[1]);
}
console.log("About videos:", abt.match(/<video[\s\S]*?<\/video>/gi)?.length || 0);
console.log("Has Tracing:", abt.match(/Tracing[^<]*/gi));
console.log("Has Mission/Vision:", abt.match(/(?:Mission|Vision)[^<]{0,60}/gi));

const con = fs.readFileSync("public/assets/pages/contact-us.html", "utf8");
console.log("\n=== CONTACT US SECTIONS ===");
for (const m of con.matchAll(/<section[^>]*class="([^"]*)"/gi)) {
  console.log(" ", m[1]);
}
console.log("Has form:", con.includes("<form"));
