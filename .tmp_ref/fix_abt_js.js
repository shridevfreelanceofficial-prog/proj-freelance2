const fs = require("fs");
const { execSync } = require("child_process");

let a = fs.readFileSync("public/assets/pages/about-us-scripts.js", "utf8");
// Remove any stray })(); inserted earlier
a = a.replace(/\}\)\(\);\r?\n(?=\} catch\(e\))/g, "");

// Replace container1 earth block cleanly inside its try {}
a = a.replace(
  /gsap\.registerPlugin\(ScrollTrigger,\s*ScrollSmoother\);\s*const container1 = [^;]+;[\s\S]*?(?=\} catch\(e\) \{ console\.warn\('Page script err:', e\); \})/,
  `gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
const container1 = document.getElementById("earthContainer");
if (container1) {
  // Earth handled by custom.js
}
`
);

fs.writeFileSync("public/assets/pages/about-us-scripts.js", a, "utf8");
execSync('node --check "public/assets/pages/about-us-scripts.js"', { stdio: "inherit" });
console.log("about-us-scripts.js syntax OK!");
