const fs = require("fs");
const path = require("path");

const htmlFiles = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join("public/assets/pages", f)),
];

const brandLogoHtml = `<span class="shridev-brand-wrap"><img src="/assets/images/shridev-logo.png" alt="ShriDev Freelance" /><span class="shridev-wordmark"><span class="c-dark">Shri</span><span class="c-teal">Dev</span> <span class="c-dark">Freelance</span></span></span>`;

function updateSharedHeaderFooter(html) {
  // Replace header brand logo
  html = html.replace(
    /<a href="\/" class="brandLogo">[\s\S]*?<\/a>/gi,
    `<a href="/" class="brandLogo">${brandLogoHtml}</a>`
  );

  // Replace "Our Offerings" in header/footer
  html = html.replace(/Our Offerings/g, "Our Services");

  // Replace dropdown items in header & footer offering list
  html = html.replace(/Fine Fragrances/g, "Website Development");
  html = html.replace(/Personal Care/g, "App Development");
  html = html.replace(/Aromatherapy/g, "Custom Software Development");
  html = html.replace(/Home Care/g, "Automation and AI Workflows");
  html = html.replace(/Air Care/g, "Custom Software Development");

  // Replace Imperial Fragrances brand text
  html = html.replace(/Imperial Fragrances &amp; Flavours Pvt\. Ltd\./gi, "ShriDev Freelance");
  html = html.replace(/Imperial Fragrances/gi, "ShriDev Freelance");
  html = html.replace(/Imperial fragrances/gi, "ShriDev Freelance");
  html = html.replace(/©\s*2026\s*ShriDev Freelance/gi, "© 2026 ShriDev Freelance. All rights reserved.");

  // Replace footer brochure copy
  html = html.replace(
    /Discover the essence of luxury with ShriDev Freelance\. Download our exclusive brochure[\s\S]*?precision\./gi,
    "Explore our capabilities, custom software architecture, and AI automation case studies in our ShriDev Freelance company profile."
  );

  // Replace footer logos with ShriDev Freelance logo
  html = html.replace(
    /<img[^>]*src="\/assets\/uploads\/(?:Group-1\.svg|footerlogo\.png)"[^>]*>/gi,
    brandLogoHtml
  );

  return html;
}

// 1) Update all shared header/footer & brand text
for (const file of htmlFiles) {
  let c = fs.readFileSync(file, "utf8");
  c = updateSharedHeaderFooter(c);
  fs.writeFileSync(file, c, "utf8");
}

// 2) Homepage specific transformations
let home = fs.readFileSync("public/assets/home-body.html", "utf8");

// 2a) Loader text-left & text-right -> ShriDev Freelance (keep frame-container Layer_1..Layer_6 zoom!)
home = home.replace(
  /<div class="text-wrapper">[\s\S]*?<\/div>/,
  `<div class="text-wrapper">
                <span class="text-left shridev-wordmark" style="font-size:clamp(28px,4vw,56px);background:rgba(255,255,255,0.92);padding:8px 18px;border-radius:10px;"><span class="c-dark">Shri</span><span class="c-teal">Dev</span></span>
                <span class="text-right shridev-wordmark" style="font-size:clamp(28px,4vw,56px);background:rgba(255,255,255,0.92);padding:8px 18px;border-radius:10px;"><span class="c-dark">Freelance</span></span>
            </div>`
);

// 2b) Hero Banner -> Emerald Archway background + 4 corner cards + center copy + #scrollBtn
home = home.replace(
  /<!-- hero banner start -->[\s\S]*?<!-- hero banner close -->/,
  `<!-- hero banner start -->
         <div class="herobanner hero-shridev-grid">
             <img src="/assets/images/hero-section/Emerald Archway at Mountain Sunrise.png" alt="ShriDev Freelance" class="img-fluid imgBig" style="opacity:0.95;" />
             <div class="hero-shridev-overlay"></div>

             <!-- 4 Corner Showcase Cards -->
             <a href="/offering?text=1" class="hero-corner-card hc-lt">
                 <img src="/assets/images/hero-section/Glowing Website Development Dashboard.png" alt="Website Development" />
                 <div class="hc-label"><span>Website Development</span><span>&rarr;</span></div>
             </a>
             <a href="/offering?text=3" class="hero-corner-card hc-lb">
                 <img src="/assets/images/hero-section/Custom Software Solutions Panel (1).png" alt="Custom Software Solution" />
                 <div class="hc-label"><span>Custom Software Solution</span><span>&rarr;</span></div>
             </a>
             <a href="/offering?text=2" class="hero-corner-card hc-rt">
                 <img src="/assets/images/hero-section/Neon E-Commerce Solutions Mockup (1).png" alt="E-commerce Solutions" />
                 <div class="hc-label"><span>E-commerce Solutions</span><span>&rarr;</span></div>
             </a>
             <a href="/offering?text=4" class="hero-corner-card hc-rb">
                 <img src="/assets/images/hero-section/Futuristic Robot Automation Banner (1).png" alt="Automation & AI Workflows" />
                 <div class="hc-label"><span>Automation &amp; AI Workflows</span><span>&rarr;</span></div>
             </a>

             <div class="heroOverley" style="position:relative;z-index:4;">
                 <div class="container">
                     <div class="row">
                         <div class="col-md-12 text-center">
                             <div style="font-size:12px;letter-spacing:0.35em;text-transform:uppercase;color:#a7f3d0;margin-bottom:14px;">WEB &bull; SOFTWARE &bull; AUTOMATION</div>
                             <h1>Crafting <br />Digital <span><i>Experiences.</i></span></h1>
                             <h6>Websites, custom software &amp; automation solutions for businesses and growing brands.</h6>
                             <div class="loadingBar"></div>
                             <a href="#offeringsecId" id="scrollBtn"><span class="desktext">SCROLL</span> <span class="mobiletext">SWIPE</span> DOWN</a>
                         </div>
                     </div>
                 </div>
             </div>
         </div>
         <!-- hero banner close -->`
);

// 2c) Offering BG -> Cinematic Neon Moonlit Tech Garden.png
home = home.replace(
  /url\(\/assets\/images\/offeringbg\.png\)/g,
  "url('/assets/images/offering-bg/Cinematic Neon Moonlit Tech Garden.png')"
);

// 2d) Offerings Title & Subtitle -> Services
home = home.replace(/<h2>Offerings<\/h2>/g, "<h2>Services</h2>");
home = home.replace(
  /The top holds delight\.[\s\S]*?Find yours\./g,
  "Clean UX, modern UI, and performance-first builds — crafted end-to-end."
);

// 2e) Offering Slider Slides -> 4 Services (no icons)
home = home.replace(
  /<div class="swiper-wrapper">[\s\S]*?<\/div>\s*<\/div>\s*<div class="swiper-button-next"/,
  `<div class="swiper-wrapper">
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem">
                                                         <img src="/assets/images/hero-section/Glowing Website Development Dashboard.png" alt="Website Development" />
                                                         <h5>Website Development</h5>
                                                     </div>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem">
                                                         <img src="/assets/images/hero-section/Neon E-Commerce Solutions Mockup (1).png" alt="App Development" />
                                                         <h5>App Development</h5>
                                                     </div>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem">
                                                         <img src="/assets/images/hero-section/Custom Software Solutions Panel (1).png" alt="Custom Software Development" />
                                                         <h5>Custom Software Development</h5>
                                                     </div>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem">
                                                         <img src="/assets/images/hero-section/Futuristic Robot Automation Banner (1).png" alt="Automation and AI Workflows" />
                                                         <h5>Automation and AI Workflows</h5>
                                                     </div>
                                                 </div>
                                             </div>
                                         </div>
                                         <div class="swiper-button-next"`
);

// 2f) Remove the video section (.videoControl + .CommitmentvideoWrapper) below Offerings on homepage
home = home.replace(
  /<div class="videoControl">[\s\S]*?(?=<div class="rndSection">|<div class="row">\s*<div class="col-sm-6">\s*<div class="rndsecWrapOuter">)/,
  ""
);

// 2g) Research & Development -> Our Work (remove Group.svg logo, replace rnd01..05 with our-work images & project copy)
home = home.replace(/<img[^>]*src="\/assets\/images\/Group\.svg"[^>]*>/gi, "");
home = home.replace(/Research &amp; development/gi, "Our Work");
home = home.replace(/Research & development/gi, "Our Work");

home = home.replace(
  /<div class="rndsecWrap">[\s\S]*?<\/div>/,
  `<div class="rndsecWrap">
                                         <span></span>
                                         <span></span>
                                         <img src="/assets/images/our-work/1796886445101-काकवी (5).png" alt="Devamrut" class="rnd01" />
                                         <img src="/assets/images/our-work/1786085701977-athecscover.png" alt="Athecs Tuition" class="rnd02" />
                                         <img src="/assets/images/our-work/1780742929681-gunesh_car_service_website.png" alt="Sri Durgaparameshwari Tourist" class="rnd03" />
                                         <img src="/assets/images/our-work/1779193475577-jaintrading.png" alt="Jain Trading Company" class="rnd04" />
                                         <img src="/assets/images/our-work/1774172195808-genius_website_cover.png" alt="Genius Educational Academy" class="rnd05" />
                                     </div>`
);

home = home.replace(
  /<div class="textscrollsecPara">[\s\S]*?<\/div>/,
  `<div class="textscrollsecPara">
                                     <p>
                                         <span id="firstText">Explore our featured digital experiences,</span>
                                         <span id="secondText">from Devamrut’s modern jaggery brand showcase and Athecs Tuition’s admissions platform,</span>
                                         <span id="thirdText">to Sri Durgaparameshwari Tourist’s booking &amp; admin suite, Jain Trading Company’s organic export portal, and Genius Educational Academy’s full-stack management system.</span>
                                     </p>
                                 </div>`
);

// 2h) Collaborate section paragraph + full-width above-footer image
home = home.replace(
  /As your trusted fragrance and perfume oil partner[\s\S]*?transformation at scale\./gi,
  "As your dedicated web, software, and AI automation partner, we don’t just write code—we architect scalable digital ecosystems. From high-converting websites and mobile apps to custom internal tools and intelligent workflows, we collaborate closely with growing brands to transform their operations at scale."
);

home = home.replace(/<div class="lh">[\s\S]*?<\/div>\s*<div class="rh">[\s\S]*?<\/div>/, "");
home = home.replace(
  /<div class="peopleHolder text-center">[\s\S]*?<\/div>/,
  `<div class="peopleHolder text-center" style="width:100vw;margin-left:calc(-50vw + 50%);margin-top:40px;">
                                 <img src="/assets/images/above-footer/Teal Tech Workflow Collaboration.png" alt="ShriDev Freelance Collaboration" style="width:100%;height:auto;display:block;object-fit:cover;" />
                             </div>`
);

fs.writeFileSync("public/assets/home-body.html", home, "utf8");
console.log("Transformed home-body.html and shared headers/footers!");
