const fs = require("fs");
const path = require("path");

const newHeaderMenuHtml = `<ul class="menunav">
                                    <li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children hasdropdown">
                                        <div class="dropdowntitlle">
                                            <a href="/offering"><span>Our Services <i class="bi bi-chevron-down"></i></span></a>
                                            <img src="/assets/images/arrowdown.svg" alt="" />
                                        </div>
                                        <div class="offer_menu">
                                            <ul>
                                                <li class="for-mmenu menu-item">
                                                    <a href="/offering"><span>View All</span></a>
                                                </li>
                                                <li class="menu-item nested-service-item">
                                                    <a href="/service-enquiry?service=Website%20Development">
                                                        <span>Website Development</span>
                                                        <i class="bi bi-chevron-right nested-arrow"></i>
                                                    </a>
                                                    <div class="nested-service-submenu">
                                                        <a href="/service-enquiry?service=E-commerce%20Solutions&parent=Website%20Development"><span>E-commerce Solutions</span></a>
                                                        <a href="/service-enquiry?service=Custom%20Software%20Development&parent=Website%20Development"><span>Custom Software Development</span></a>
                                                    </div>
                                                </li>
                                                <li class="menu-item nested-service-item">
                                                    <a href="/service-enquiry?service=App%20Development">
                                                        <span>App Development</span>
                                                        <i class="bi bi-chevron-right nested-arrow"></i>
                                                    </a>
                                                    <div class="nested-service-submenu">
                                                        <a href="/service-enquiry?service=E-commerce%20Solutions&parent=App%20Development"><span>E-commerce Solutions</span></a>
                                                        <a href="/service-enquiry?service=Custom%20Software%20Development&parent=App%20Development"><span>Custom Software Development</span></a>
                                                    </div>
                                                </li>
                                                <li class="menu-item">
                                                    <a href="/service-enquiry?service=Digital%20Marketing%20(Coming%20Soon)"><span>Digital Marketing (Coming Soon)</span></a>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li class="menu-item"><a href="/our-projects"><span>Our Projects</span></a></li>
                                    <li class="menu-item"><a href="/build-with-us"><span>Build with Us</span></a></li>
                                    <li class="menu-item"><a href="/about-us"><span>About Us</span></a></li>
                                    <li class="menu-item mobcontact"><a href="/contact-us"><span>Contact Us</span></a></li>
                                </ul>`;

const newFooterHtml = `<footer class="footerArea">
    <div class="container">
        <div class="row">
            <div class="col-md-12">
                <div class="footerContentWrapper">
                    <div class="footerContents">
                        <h4>Our Services <img src="/assets/images/arrowdown.svg" alt="arrowdown"></h4>
                        <ul class="footerNav">
                            <li><a href="/service-enquiry?service=Website%20Development">Website Development</a></li>
                            <li><a href="/service-enquiry?service=App%20Development">App Development</a></li>
                            <li><a href="/service-enquiry?service=E-commerce%20Solutions">E-commerce Solutions</a></li>
                            <li><a href="/service-enquiry?service=Custom%20Software%20Development">Custom Software Development</a></li>
                            <li><a href="/service-enquiry?service=Digital%20Marketing%20(Coming%20Soon)">Digital Marketing (Coming Soon)</a></li>
                        </ul>
                    </div>

                    <div class="footerContents">
                        <h4>Know Us <img src="/assets/images/arrowdown.svg" alt="arrowdown"></h4>
                        <ul class="footerNav">
                            <li><a href="/our-projects">Our Projects</a></li>
                            <li><a href="/build-with-us">Build with Us</a></li>
                            <li><a href="/about-us">About Us</a></li>
                            <li><a href="/contact-us">Contact Us</a></li>
                        </ul>
                    </div>

                    <div class="footerContents">
                        <h4>Socials</h4>
                        <ul class="socialNav">
                            <li>
                                <a href="https://www.instagram.com/shridev_freelance?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram @shridev_freelance"><i class="bi bi-instagram"></i></a>
                            </li>
                            <li>
                                <a href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="col-md-12">
                <div class="copyRightText">
                    <p>© 2026 ShriDev Freelance. All rights reserved.</p>
                </div>
            </div>
        </div>
    </div>
</footer>`;

const htmlFiles = [
  "public/assets/home-body.html",
  ...fs
    .readdirSync("public/assets/pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join("public/assets/pages", f)),
];

for (const file of htmlFiles) {
  let c = fs.readFileSync(file, "utf8");
  // Replace active <ul class="menunav">...</ul> inside <header>
  c = c.replace(/<header class="headerArea">([\s\S]*?)<\/header>/i, (header) => {
    // Strip commented old menunav blocks if any and replace first active menunav
    const cleaned = header.replace(/<!--[\s\S]*?-->/g, "");
    return cleaned.replace(/<ul class="menunav">[\s\S]*?<\/ul>\s*(?=<a href="\/contact-us")/i, newHeaderMenuHtml + "\n                                ");
  });

  // Replace footer
  c = c.replace(/<footer class="footerArea">[\s\S]*?<\/footer>/i, newFooterHtml);
  fs.writeFileSync(file, c, "utf8");
  console.log("Updated header & footer in", file);
}

// Homepage specific updates
let home = fs.readFileSync("public/assets/home-body.html", "utf8");

// Hero subtitle & cards -> redirect to /service-enquiry, remove AI automation
home = home.replace(
  /WEB &bull; SOFTWARE &bull; AUTOMATION/gi,
  "WEB &bull; APPS &bull; DIGITAL SOLUTIONS"
);
home = home.replace(
  /Websites, custom software &amp; automation solutions for businesses and growing brands\./gi,
  "Websites, mobile apps, e-commerce &amp; custom software solutions for growing brands."
);
home = home.replace(
  /<div class="hero-cards-mobile-grid">[\s\S]*?<\/div>\s*<\/div>\s*<!-- hero banner close -->/i,
  `<div class="hero-cards-mobile-grid">
                 <a href="/service-enquiry?service=Website%20Development" class="hero-corner-card hc-lt">
                     <img src="/assets/images/hero-section/Glowing Website Development Dashboard.png" alt="Website Development" />
                     <div class="hc-label"><span>Website Development</span><span>&rarr;</span></div>
                 </a>
                 <a href="/service-enquiry?service=Custom%20Software%20Development&parent=Website%20Development" class="hero-corner-card hc-lb">
                     <img src="/assets/images/hero-section/Custom Software Solutions Panel (1).png" alt="Custom Software Development" />
                     <div class="hc-label"><span>Custom Software Development</span><span>&rarr;</span></div>
                 </a>
                 <a href="/service-enquiry?service=E-commerce%20Solutions&parent=Website%20Development" class="hero-corner-card hc-rt">
                     <img src="/assets/images/hero-section/Neon E-Commerce Solutions Mockup (1).png" alt="E-commerce Solutions" />
                     <div class="hc-label"><span>E-commerce Solutions</span><span>&rarr;</span></div>
                 </a>
                 <a href="/service-enquiry?service=App%20Development" class="hero-corner-card hc-rb">
                     <img src="/assets/images/hero-section/Futuristic Robot Automation Banner (1).png" alt="App Development" />
                     <div class="hc-label"><span>App Development</span><span>&rarr;</span></div>
                 </a>
             </div>
         </div>
         <!-- hero banner close -->`
);

// Homepage Services slider -> Website Development, App Development, Digital Marketing (Coming Soon)
home = home.replace(
  /<div class="swiper offeringSlider">[\s\S]*?<\/div>\s*<\/div>\s*<div class="swiper-button-next"/i,
  `<div class="swiper offeringSlider">
                                             <div class="swiper-wrapper">
                                                 <div class="swiper-slide">
                                                     <a href="/service-enquiry?service=Website%20Development" style="text-decoration:none;display:block;height:100%;">
                                                         <div class="offeringItem" style="background:linear-gradient(155deg,#1E2436 0%,#2A757B 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);cursor:pointer;">
                                                             <span style="font-size:12px;letter-spacing:0.2em;color:#48b8c0;text-transform:uppercase;margin-bottom:8px;">Starting ₹9,000</span>
                                                             <h5>Website Development</h5>
                                                             <span style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:6px;">Includes E-commerce &amp; Custom Software</span>
                                                         </div>
                                                     </a>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <a href="/service-enquiry?service=App%20Development" style="text-decoration:none;display:block;height:100%;">
                                                         <div class="offeringItem" style="background:linear-gradient(155deg,#1E2436 0%,#225e63 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);cursor:pointer;">
                                                             <span style="font-size:12px;letter-spacing:0.2em;color:#48b8c0;text-transform:uppercase;margin-bottom:8px;">Starting ₹45,000</span>
                                                             <h5>App Development</h5>
                                                             <span style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:6px;">Includes E-commerce &amp; Custom Software</span>
                                                         </div>
                                                     </a>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <a href="/service-enquiry?service=Digital%20Marketing%20(Coming%20Soon)" style="text-decoration:none;display:block;height:100%;">
                                                         <div class="offeringItem" style="background:linear-gradient(155deg,#131b24 0%,#2A757B 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);cursor:pointer;">
                                                             <span style="font-size:12px;letter-spacing:0.2em;color:#a7f3d0;text-transform:uppercase;margin-bottom:8px;">Coming Soon</span>
                                                             <h5>Digital Marketing (Coming Soon)</h5>
                                                             <span style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:6px;">Join Early Access Waitlist</span>
                                                         </div>
                                                     </a>
                                                 </div>
                                             </div>
                                         </div>
                                         <div class="swiper-button-next"`
);

// Collaborate paragraph: remove AI automation mention
home = home.replace(
  /As your dedicated web, software, and AI automation partner[\s\S]*?operations at scale\./i,
  "As your dedicated website, mobile app, e-commerce, and custom software partner, we don’t just write code—we architect scalable digital ecosystems. From high-converting websites and mobile apps to custom internal tools, we collaborate closely with growing brands to transform their operations at scale."
);

fs.writeFileSync("public/assets/home-body.html", home, "utf8");
console.log("Updated home-body.html hero, services slider, and collaborate copy.");

// Offering page: update all CTAs to /service-enquiry?service=... & replace AI Automation with Digital Marketing (Coming Soon)
let off = fs.readFileSync("public/assets/pages/offering.html", "utf8");
off = off.replace(
  /Websites, mobile apps, custom software, and AI automation workflows engineered with clean UX, modern UI, and performance-first architecture\./i,
  "Website Development, App Development, E-commerce Solutions, Custom Software Development, and Digital Marketing (Coming Soon) — engineered with clean UX, modern UI, and performance-first architecture."
);

// Website Dev buttons -> /service-enquiry
off = off.replace(
  /<a href="https:\/\/wa\.me\/917045332855\?text=[^"]*Starter[^"]*"[^>]*>Choose Starter<\/a>/i,
  `<a href="/service-enquiry?service=Website%20Development&plan=Starter" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Choose Starter</a>`
);
off = off.replace(
  /<a href="https:\/\/wa\.me\/917045332855\?text=[^"]*Professional[^"]*"[^>]*>Choose Professional<\/a>/i,
  `<a href="/service-enquiry?service=Website%20Development&plan=Professional" style="margin-top:auto;background:#2A757B;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Choose Professional</a>`
);
off = off.replace(
  /<a href="https:\/\/wa\.me\/917045332855\?text=[^"]*E-Commerce[^"]*"[^>]*>Choose E-Commerce<\/a>/i,
  `<a href="/service-enquiry?service=E-commerce%20Solutions&parent=Website%20Development&plan=E-Commerce%20Website" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Choose E-Commerce</a>`
);

// App Dev buttons -> /service-enquiry
off = off.replace(
  /<a href="https:\/\/wa\.me\/917045332855\?text=[^"]*MVP[^"]*"[^>]*>Select MVP Starter<\/a>/i,
  `<a href="/service-enquiry?service=App%20Development&plan=MVP%20Starter" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;border:1px solid #2A757B;">Select MVP Starter</a>`
);
off = off.replace(
  /<a href="https:\/\/wa\.me\/917045332855\?text=[^"]*Cross[^"]*"[^>]*>Select Cross Platform<\/a>/i,
  `<a href="/service-enquiry?service=App%20Development&plan=Cross%20Platform" style="margin-top:auto;background:#2A757B;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Select Cross Platform</a>`
);
off = off.replace(
  /<a href="https:\/\/wa\.me\/917045332855\?text=[^"]*Enterprise[^"]*"[^>]*>Select Enterprise Level<\/a>/i,
  `<a href="/service-enquiry?service=App%20Development&plan=Enterprise%20Level" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;border:1px solid #2A757B;">Select Enterprise Level</a>`
);

// Replace bottom section (Custom Software & AI Workflows -> Custom Software + Digital Marketing Coming Soon)
off = off.replace(
  /<!-- Custom Software & Automation\/AI Workflows -->[\s\S]*?<\/section>/i,
  `<!-- Custom Software & Digital Marketing (Coming Soon) -->
    <section id="custom-software" style="padding:80px 20px;background:linear-gradient(135deg,#1E2436 0%,#14383c 100%);color:#fff;">
      <div class="container" style="max-width:1140px;">
        <div class="row g-4">
          <div class="col-lg-6 offer-anim-card">
            <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(72,184,192,0.3);border-radius:18px;padding:36px;height:100%;display:flex;flex-direction:column;">
              <span style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#48b8c0;">03 &bull; Custom Software Development</span>
              <h3 style="font-size:28px;margin:10px 0 14px;color:#fff;">Custom Software &amp; Admin Systems</h3>
              <p style="color:rgba(255,255,255,0.82);font-size:15px;line-height:1.7;">
                Tailored ERP dashboards, booking &amp; billing systems, CRM portals, inventory tools, and PostgreSQL/Prisma cloud backends built specifically for your workflow.
              </p>
              <p style="color:#48b8c0;font-weight:600;margin:16px 0 22px;">Pricing: Based on Requirements</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:auto;">
                <a href="/service-enquiry?service=Custom%20Software%20Development" style="background:#2A757B;color:#fff;padding:12px 24px;border-radius:999px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:8px;"><span>Enquire Now</span><i class="bi bi-arrow-right"></i></a>
                <a href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20am%20interested%20in%20Custom%20Software%20Development.%20Let's%20discuss%20my%20requirements." target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:8px;"><i class="bi bi-whatsapp"></i> WhatsApp Us</a>
              </div>
            </div>
          </div>
          <div class="col-lg-6 offer-anim-card">
            <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(72,184,192,0.3);border-radius:18px;padding:36px;height:100%;display:flex;flex-direction:column;">
              <span style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#a7f3d0;">04 &bull; Coming Soon</span>
              <h3 style="font-size:28px;margin:10px 0 14px;color:#fff;">Digital Marketing (Coming Soon)</h3>
              <p style="color:rgba(255,255,255,0.82);font-size:15px;line-height:1.7;">
                Strategic social media management, reels &amp; content creation, SEO growth campaigns, and lead generation services launching soon at ShriDev Freelance.
              </p>
              <p style="color:#a7f3d0;font-weight:600;margin:16px 0 22px;">Join Our Priority Waitlist</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:auto;">
                <a href="/service-enquiry?service=Digital%20Marketing%20(Coming%20Soon)" style="background:#2A757B;color:#fff;padding:12px 24px;border-radius:999px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:8px;"><span>Notify Me</span><i class="bi bi-arrow-right"></i></a>
                <a href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20please%20notify%20me%20when%20Digital%20Marketing%20launches." target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:8px;"><i class="bi bi-whatsapp"></i> WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`
);

fs.writeFileSync("public/assets/pages/offering.html", off, "utf8");
console.log("Updated offering.html packages & removed AI Automation.");
