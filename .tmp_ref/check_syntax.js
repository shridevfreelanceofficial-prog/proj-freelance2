const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const files = [
  "public/assets/js/custom.js",
  "public/assets/home-scripts.js",
  ...fs.readdirSync("public/assets/pages").filter((f) => f.endsWith("-scripts.js")).map((f) => path.join("public/assets/pages", f)),
];

const fixMap = [
  [/\bwindo\?\./g, "window?."],
  [/\bdocumen\?\./g, "document?."],
  [/\bmobileBt\?\./g, "mobileBtn?."],
  [/\bopenBt\?\./g, "openBtn?."],
  [/\bcloseBt\?\./g, "closeBtn?."],
  [/\btrigge\?\./g, "trigger?."],
  [/\bbt\?\./g, "btn?."],
  [/\bmoda\?\./g, "modal?."],
  [/\bmodalBod\?\./g, "modalBody?."],
  [/\bsearchInpu\?\./g, "searchInput?."],
  [/\bite\?\./g, "item?."],
  [/\bvide\?\./g, "video?."],
  [/\btitl\?\./g, "title?."],
  [/\boptio\?\./g, "option?."],
  [/\bdomElemen\?\./g, "domElement?."],
  [/\bcontainer1?\?\./g, (m) => m.includes("1") ? "container1?." : "container?."],
  [/\bsoundBt\?\./g, "soundBtn?."],
  [/\bplayPauseBt\?\./g, "playPauseBtn?."],
  [/\bfullscreenBt\?\./g, "fullscreenBtn?."],
  [/\)\?\.\?\./g, ")?."],
  // Fix any double ?.?. or broken ?)
  [/\?\.\?\./g, "?."],
];

for (const f of files) {
  let c = fs.readFileSync(f, "utf8");
  for (const [re, rep] of fixMap) {
    c = c.replace(re, rep);
  }
  // Check for any remaining truncated words before ?.addEventListener
  const bad = c.match(/\b[a-zA-Z0-9_]+\?\.addEventListener/g) || [];
  console.log(f, "-> guarded calls:", [...new Set(bad)].join(", "));
  fs.writeFileSync(f, c, "utf8");
  try {
    execSync(`node --check "${f}"`, { stdio: "pipe" });
    console.log("  SYNTAX OK:", f);
  } catch (err) {
    console.log("  SYNTAX ERROR in", f, err.stderr.toString());
  }
}
