const fs = require("fs");
const path = require("path");

const cssFiles = fs.readdirSync("public/assets/css").map((f) => path.join("public/assets/css", f));
const missing = new Set();

for (const f of cssFiles) {
  const c = fs.readFileSync(f, "utf8");
  const matches = c.match(/url\(["']?([^)"']+)["']?\)/g) || [];
  for (const m of matches) {
    let rel = m.replace(/^url\(["']?/, "").replace(/["']?\)$/, "").trim();
    if (rel.startsWith("data:") || rel.startsWith("http")) continue;
    const resolved = path.normalize(path.join("public/assets/css", rel));
    if (!fs.existsSync(resolved)) {
      missing.add(rel);
    }
  }
}

console.log("Missing CSS assets (" + missing.size + "):");
for (const x of missing) console.log(" ", x);
