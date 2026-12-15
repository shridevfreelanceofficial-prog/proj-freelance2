const fs = require("fs");

// 1) TRANSFORM OFFERING.HTML
let off = fs.readFileSync("public/assets/pages/offering.html", "utf8");
off = off.replace(/\/assets\/images\/bg-img[123]\.jpg/g, "/assets/images/offering-bg/Cinematic Neon Moonlit Tech Garden.png");
off = off.replace(/\/assets\/uploads\/Perfume-in-Bush-1-1\.png/g, "/assets/images/hero-section/Glowing Website Development Dashboard.png");
off = off.replace(/\/assets\/uploads\/Perfume-in-Bush-2\.png/g, "/assets/images/hero-section/Neon E-Commerce Solutions Mockup (1).png");
off = off.replace(/\/assets\/uploads\/Perfume-in-Bush-3\.jpg/g, "/assets/images/hero-section/Custom Software Solutions Panel (1).png");
off = off.replace(/\/assets\/uploads\/Perfume-in-Bush-4\.png/g, "/assets/images/hero-section/Futuristic Robot Automation Banner (1).png");

// Remove all fragrance icon images inside offering cards
off = off.replace(/<img[^>]*src="\/assets\/uploads\/f\d+[^"]*\.png"[^>]*>/gi, "");

// Update key_head copy
off = off.replace(
  /<h1>The key to <span><i>sensory<\/i> secrets<\/span><\/h1>/i,
  "<h1>The key to <span><i>digital</i> growth</span></h1>"
);
off = off.replace(
  /A signature smell is everlasting\.[\s\S]*?joyful associations\./i,
  "Clean UX, modern UI, and performance-first engineering — crafted end-to-end. From high-converting websites and mobile apps to custom software and AI workflows, ShriDev Freelance builds scalable digital products tailored to your business."
);

// Replace any leftover fragrance paragraphs inside offering sections
off = off.replace(/scent|fragrance|perfume|aroma|olfactory/gi, (m) => {
  const map = {
    scent: "digital product",
    fragrance: "software solution",
    perfume: "web application",
    aroma: "interface",
    olfactory: "digital",
  };
  return map[m.toLowerCase()] || "solution";
});

fs.writeFileSync("public/assets/pages/offering.html", off, "utf8");
console.log("Transformed offering.html");

// 2) TRANSFORM ABOUT-US.HTML
let abt = fs.readFileSync("public/assets/pages/about-us.html", "utf8");

// Replace video inside .theLegend with Video-85417.mp4
abt = abt.replace(
  /<section class="theLegend"[\s\S]*?<\/section>/i,
  (sec) => {
    sec = sec.replace(/<source[^>]*src="[^"]+"[^>]*>/gi, '<source src="/assets/images/founder/Video-85417.mp4" type="video/mp4" />');
    sec = sec.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '<h1>Crafting Digital <span><i>Experiences.</i></span></h1>');
    return sec;
  }
);

// Replace .perfume_manufracturer -> What We Do + Founder image (founder.jpg)
abt = abt.replace(
  /<img[^>]*src="\/assets\/images\/girl\.png"[^>]*>/gi,
  '<img src="/assets/images/founder/founder.jpg" alt="Shrikesh Uday Shetty - Founder of ShriDev Freelance" class="perfumeGirl" style="border-radius:16px;object-fit:cover;max-height:520px;" />'
);
abt = abt.replace(
  /<div class="perfume_manufracturerContent">[\s\S]*?<\/div>/i,
  `<div class="perfume_manufracturerContent">
                        <span style="display:inline-block;font-size:12px;letter-spacing:0.25em;text-transform:uppercase;color:#48b8c0;margin-bottom:10px;">What We Do</span>
                        <h2>Websites, Apps, Custom Software &amp; AI Automation</h2>
                        <p>Led by founder <strong>Shrikesh Uday Shetty</strong> (B.Sc CS), ShriDev Freelance engineers high-performance websites, dynamic web apps, custom business software, and intelligent AI workflows. We combine modern tech stacks like Next.js with clean UX and reliable delivery to help growing brands scale effortlessly.</p>
                    </div>`
);

// Replace "Tracing over 30+ countries" -> Navi Mumbai nodes
abt = abt.replace(
  /Tracing over[\s\S]*?(<\/h2>|<\/h3>|<\/p>)/i,
  "We had covered Panvel, Kamothe, Kharghar, Belapur, Seawoods, Nerul and more coming.$1"
);

// Update country list inside .country if present
abt = abt.replace(
  /<section class="country[\s\S]*?<\/section>/i,
  `<section class="country p-0">
            <div class="container">
                <div class="row justify-content-center text-center">
                    <div class="col-lg-10">
                        <h3 class="mb-4" style="color:#ffffff;">Areas We Serve</h3>
                        <p style="color:#48b8c0;font-size:18px;letter-spacing:0.06em;">
                            Panvel &bull; Kamothe &bull; Kharghar &bull; Belapur &bull; Seawoods &bull; Nerul &bull; &amp; More Coming
                        </p>
                    </div>
                </div>
            </div>
        </section>`
);

// Update Mission & Vision copy
abt = abt.replace(
  /(<div class="mission_cont">[\s\S]*?<p>)[\s\S]*?(<\/p>)/i,
  "$1To empower businesses and growing brands with fast, scalable websites, custom software, and AI-driven automation workflows built with clean engineering and transparent collaboration.$2"
);
abt = abt.replace(
  /(<div class="vision_cont">[\s\S]*?<p>)[\s\S]*?(<\/p>)/i,
  "$1To become the most trusted full-stack digital engineering partner across Navi Mumbai and beyond—turning ambitious ideas into enduring digital products.$2"
);

// Remove the video section (.abt_sec_video) below Vision & Mission
abt = abt.replace(/<section class="abt_sec_video"[\s\S]*?<\/section>/i, "");

// Update .vision_hd below Vision & Mission -> Process / How We Work
abt = abt.replace(
  /(<div class="vision_hd text-center">[\s\S]*?<h2[^>]*>)[\s\S]*?(<\/h2>)/i,
  "$1How We <span>Work</span>$2"
);

fs.writeFileSync("public/assets/pages/about-us.html", abt, "utf8");
console.log("Transformed about-us.html");

// 3) UPDATE THREE.JS 3D EARTH PINS IN CUSTOM.JS & ABOUT-US-SCRIPTS.JS
const naviMumbaiPins = `
    addPin(18.9894, 73.1175, "Panvel", "in");
    addPin(19.0166, 73.0956, "Kamothe", "in");
    addPin(19.0473, 73.0699, "Kharghar", "in");
    addPin(19.0237, 73.0404, "Belapur", "in");
    addPin(19.0219, 73.0185, "Seawoods", "in");
    addPin(19.0338, 73.0196, "Nerul", "in");
`;

for (const jsFile of ["public/assets/js/custom.js", "public/assets/pages/about-us-scripts.js"]) {
  let js = fs.readFileSync(jsFile, "utf8");
  js = js.replace(
    /function createPins\(\)\s*\{[\s\S]*?\n\s*\}/,
    `function createPins() {${naviMumbaiPins}  }`
  );
  // Rotate initial earth view toward India (73°E)
  js = js.replace(/const baseRotation = -Math\.PI \/ 2;/g, "const baseRotation = -Math.PI * 0.9;");
  fs.writeFileSync(jsFile, js, "utf8");
}
console.log("Updated 3D Earth pins in custom.js & about-us-scripts.js");

// 4) TRANSFORM CONTACT-US.HTML -> Show ONLY the Contact Form with clean UI/UX
let con = fs.readFileSync("public/assets/pages/contact-us.html", "utf8");
con = con.replace(/<section class="contact_sec"[\s\S]*?<\/section>/i, "");
con = con.replace(
  /(<section class="contact-frm-sec"[^>]*>)/i,
  `<section class="contact-frm-sec" style="padding-top:140px;padding-bottom:90px;min-height:85vh;">`
);
con = con.replace(/Get in Touch/gi, "Start a Project with ShriDev Freelance");
fs.writeFileSync("public/assets/pages/contact-us.html", con, "utf8");
console.log("Transformed contact-us.html");
