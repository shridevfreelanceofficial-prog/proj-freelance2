const fs = require("fs");

// 1) Delete demo.mp4 and demo-mob.mp4
for (const v of ["public/assets/videos/demo.mp4", "public/assets/videos/demo-mob.mp4"]) {
  if (fs.existsSync(v)) fs.unlinkSync(v);
}

// 2) Fix home-body.html:
//    - Remove CommitmentvideoWrapper (demo.mp4 / demo-mob.mp4)
//    - Premium loader text without background box
//    - Restore 5-span #firstText..#fifthText in Our Work (rndSection)
let home = fs.readFileSync("public/assets/home-body.html", "utf8");

home = home.replace(/<div class="CommitmentvideoWrapper">[\s\S]*?<\/div>\s*(?=<div class="fixed_btn">)/i, "");

home = home.replace(
  /<div class="text-wrapper">[\s\S]*?<\/div>/,
  `<div class="text-wrapper">
                <span class="text-left shridev-wordmark" style="font-size:clamp(30px,4.5vw,60px);letter-spacing:0.04em;"><span class="c-dark">Shri</span><span class="c-teal">Dev</span></span>
                <span class="text-right shridev-wordmark" style="font-size:clamp(30px,4.5vw,60px);letter-spacing:0.04em;"><span class="c-dark">Freelance</span></span>
            </div>`
);

home = home.replace(
  /<div class="textscrollsecPara">[\s\S]*?<\/div>/,
  `<div class="textscrollsecPara">
                                     <p>
                                         <span id="firstText">Devamrut — Modern responsive business website showcasing premium jaggery products, brand identity, and partner discovery.</span>
                                         <span id="secondText">Athecs Tuition — Intuitive educational platform highlighting student achievements, results, admissions, and branch details.</span>
                                         <span id="thirdText">Sri Durgaparameshwari Tourist — Luxury transport &amp; booking platform with admin dashboard, gallery, and automated confirmations.</span>
                                         <span id="fourthText">Jain Trading Company — Organic herbal sourcing &amp; export profile built for wholesalers, Ayurvedic brands, and bulk buyers.</span>
                                         <span id="fifthText">Genius Educational Academy — Full-stack academy portal with Neon PostgreSQL, media management, and dynamic student feedback.</span>
                                     </p>
                                 </div>`
);

fs.writeFileSync("public/assets/home-body.html", home, "utf8");

// 3) Fix about-us.html:
//    - Remove extra PNGs (grass, redshape, frame, vision-bg, etc.)
//    - Expand What We Do content
let abt = fs.readFileSync("public/assets/pages/about-us.html", "utf8");

abt = abt.replace(/<img[^>]*src="\/assets\/images\/(?:front-grass|back-grass|back-grass-mobile|redshapeLeft|redshapeRight|frame-left|frame-right|vision-bg|overlay|flower|topleftflower1|toprightflower|moon|gate)[^"]*"[^>]*>/gi, "");

abt = abt.replace(
  /<div class="perfume_manufracturerContent">[\s\S]*?<\/div>/i,
  `<div class="perfume_manufracturerContent">
                        <span style="display:inline-block;font-size:12px;letter-spacing:0.25em;text-transform:uppercase;color:#48b8c0;margin-bottom:10px;">What We Do</span>
                        <h2>Clean UX, Modern UI &amp; Performance-First Builds</h2>
                        <p>Led by founder <strong>Shrikesh Uday Shetty</strong> (B.Sc CS), ShriDev Freelance engineers high-performance websites, mobile apps, custom software, and intelligent AI automation workflows tailored to scale modern businesses.</p>
                        <ul style="list-style:none;padding:0;margin:18px 0 0;display:grid;gap:10px;text-align:left;color:rgba(255,255,255,0.88);font-size:14px;">
                            <li><strong style="color:#48b8c0;">01. Website Development:</strong> Next.js &amp; SEO-ready websites tuned for speed and conversion.</li>
                            <li><strong style="color:#48b8c0;">02. App Development:</strong> Cross-platform mobile &amp; web apps with clean architecture.</li>
                            <li><strong style="color:#48b8c0;">03. Custom Software:</strong> Tailored dashboards, booking engines, and admin panels.</li>
                            <li><strong style="color:#48b8c0;">04. Automation &amp; AI Workflows:</strong> Automated lead capture, email pipelines, and smart integrations.</li>
                        </ul>
                    </div>`
);

fs.writeFileSync("public/assets/pages/about-us.html", abt, "utf8");

// 4) Fix CSS in style.css:
//    - Services background opacity low (0.25)
//    - 9:16 portrait styling for .theLegend .videoThumb
//    - Explicit #earthContainer height so Three.js always renders
//    - Make .loader .frame-image use Layer_6.png
let css = fs.readFileSync("public/assets/css/style.css", "utf8");
css += `
/* Services section background low opacity */
.sectionWrapper .sectionbg {
  opacity: 0.25 !important;
}

/* Loader use Layer_6.png */
.loader .frame-image {
  background-image: url('../images/loader/Layer_6.png') !important;
}

/* About Us 9:16 Portrait Video */
.theLegend .videoThumb {
  aspect-ratio: 9 / 16 !important;
  width: min(360px, 78vw) !important;
  height: auto !important;
  max-height: 78vh !important;
  margin: 0 auto !important;
  border-radius: 18px !important;
  overflow: hidden !important;
}
.theLegend .videoThumb video {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
}

/* 3D Earth Container explicit dimensions */
#earthContainer, .earthContainer {
  width: 100% !important;
  height: 540px !important;
  min-height: 460px !important;
  position: relative !important;
  display: block !important;
}
`;
fs.writeFileSync("public/assets/css/style.css", css, "utf8");

// 5) Fix custom.js glowTexture (no 404 from threejs.org) and remove duplicate Earth block from about-us-scripts.js
let customJs = fs.readFileSync("public/assets/js/custom.js", "utf8");
customJs = customJs.replace(
  /const glowTexture = textureLoader\.load\([\s\S]*?\);/,
  `const glowTexture = textureLoader.load("/assets/images/map-pointer.svg");`
);
fs.writeFileSync("public/assets/js/custom.js", customJs, "utf8");

let abtJs = fs.readFileSync("public/assets/pages/about-us-scripts.js", "utf8");
abtJs = abtJs.replace(
  /gsap\.registerPlugin\(ScrollTrigger,\s*ScrollSmoother\);\s*const container1 = document\.getElementById\("earthContainer"\);[\s\S]*?animate\(\);\s*\}\)\(\);?/i,
  "// Earth 3D initialized by custom.js"
);
// Fallback: if container1 block didn't have exact ending, guard it
if (abtJs.includes('const container1 = document.getElementById("earthContainer")')) {
  abtJs = abtJs.replace(
    'const container1 = document.getElementById("earthContainer");',
    'const container1 = null; // handled by custom.js'
  );
}
fs.writeFileSync("public/assets/pages/about-us-scripts.js", abtJs, "utf8");

console.log("Applied all final fixes!");
