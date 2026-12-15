const fs = require("fs");
let c = fs.readFileSync("public/assets/js/offer-custom.js", "utf8");
c = c.replace(
  /window\.addEventListener\(\s*["']load["']\s*,/g,
  '(function(fn){ if(document.readyState==="complete"){setTimeout(fn,50);} else {window.addEventListener("load",fn);} })('
);
fs.writeFileSync("public/assets/js/offer-custom.js", c, "utf8");
console.log("Patched window.load in offer-custom.js");
