const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const files = [
  "public/assets/js/custom.js",
  "public/assets/home-scripts.js",
  ...fs.readdirSync("public/assets/pages").filter((f) => f.endsWith("-scripts.js")).map((f) => path.join("public/assets/pages", f)),
];

const fixMap = [
  [/\bwindo\??\./g, "window."],
  [/\bdocumen\??\./g, "document."],
  [/\bmobileBt\??\./g, "mobileBtn?."],
  [/\bopenBt\??\./g, "openBtn?."],
  [/\bcloseBt\??\./g, "closeBtn?."],
  [/\btrigge\??\./g, "trigger?."],
  [/\bbt\??\./g, "btn?."],
  [/\bmoda\??\./g, "modal?."],
  [/\bmodalBod\??\./g, "modalBody?."],
  [/\bsearchInpu\??\./g, "searchInput?."],
  [/\bite\??\./g, "item?."],
  [/\bvide\??\./g, "video?."],
  [/\btitl\??\./g, "title?."],
  [/\boptio\??\./g, "option?."],
  [/\bdomElemen\??\./g, "domElement?."],
  [/\bcontainer1?\??\.addEventListener/g, (m) => m.includes("1") ? "container1?.addEventListener" : "container?.addEventListener"],
  [/\bcontaine\??\.addEventListener/g, "container?.addEventListener"],
  [/\bfileInpu\??\.addEventListener/g, "fileInput?.addEventListener"],
  [/\bdropZon\??\.addEventListener/g, "dropZone?.addEventListener"],
  [/\bremoveBt\??\.addEventListener/g, "removeBtn?.addEventListener"],
  [/\bdeleteTex\??\.addEventListener/g, "deleteText?.addEventListener"],
  [/\bsoundBt\??\./g, "soundBtn?."],
  [/\bplayPauseBt\??\./g, "playPauseBtn?."],
  [/\bfullscreenBt\??\./g, "fullscreenBtn?."],
  [/\bscrollBt\??\./g, "scrollBtn?."],
  [/\bmodal1\??\./g, "modal1?."],
];

for (const f of files) {
  let c = fs.readFileSync(f, "utf8");
  for (const [re, rep] of fixMap) {
    c = c.replace(re, rep);
  }
  fs.writeFileSync(f, c, "utf8");
  execSync(`node --check "${f}"`, { stdio: "inherit" });
  const matches = c.match(/\b[a-zA-Z0-9_]+\??\.addEventListener/g) || [];
  console.log(f, "->", [...new Set(matches)].join(", "));
}
