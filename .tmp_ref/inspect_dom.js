const fs = require("fs");
const h = fs.readFileSync("public/assets/home-body.html", "utf8");
const show = (label, re) => {
  const m = h.match(re);
  console.log("=== " + label + " ===");
  console.log(m ? m[0].slice(0, 1400) : "NOT FOUND");
};
show("LOADER", /<div class="loader[\s\S]{0,1400}/);
show("SECTION_WRAPPER", /<section class="sectionWrapper[\s\S]{0,1400}/);
show("OFFERING_SLIDER", /<div class="offeringSliderWrapper[\s\S]{0,1400}/);
show("VIDEO_CONTROL", /<div class="videoControl[\s\S]{0,1400}/);
show("RND", /<section class="reserchDevelopment[\s\S]{0,1400}/);
show("COLLAB", /<section class="collaborateSec[\s\S]{0,1400}/);
