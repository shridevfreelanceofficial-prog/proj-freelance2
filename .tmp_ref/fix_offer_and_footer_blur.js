const fs = require("fs");
const { execSync } = require("child_process");

// 1) Guard all addEventListener calls in offer-custom.js cleanly
let oc = fs.readFileSync("public/assets/js/offer-custom.js", "utf8");
for (const id of ["openBtn", "closeBtn", "modal", "modal1", "title", "link"]) {
  const re = new RegExp(`\\b${id}\\.addEventListener\\(`, "g");
  oc = oc.replace(re, `${id}?.addEventListener(`);
}
fs.writeFileSync("public/assets/js/offer-custom.js", oc, "utf8");
execSync('node --check "public/assets/js/offer-custom.js"', { stdio: "inherit" });

// 2) Ensure footer is NEVER blurred in style.css
let css = fs.readFileSync("public/assets/css/style.css", "utf8");
css += `
/* Keep Footer razor-sharp and never stuck blurred */
.footerArea,
.footerArea .container,
.footerContentWrapper,
.footerContents,
.footerNav,
.footerNav li,
.footerNav li a,
.socialNav,
.copyRightText {
  filter: none !important;
  opacity: 1 !important;
}
`;
fs.writeFileSync("public/assets/css/style.css", css, "utf8");
console.log("Guarded offer-custom.js & fixed footer blur!");
