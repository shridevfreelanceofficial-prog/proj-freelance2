const fs = require("fs");
const path = require("path");

const WA_BASE = "https://wa.me/917045332855";
const IG_URL = "https://www.instagram.com/shridev_freelance?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==";
const PORTFOLIO_URL = "https://shrikeshshettyportfolio.vercel.app/";

const htmlFiles = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join("public/assets/pages", f)),
];

// 1) Update global contact details, remove footer floral PNGs, add quick WhatsApp & Call FABs
for (const file of htmlFiles) {
  let c = fs.readFileSync(file, "utf8");

  // Remove footer floral PNGs everywhere
  c = c.replace(/<img[^>]*src="\/assets\/images\/(?:footerFlower-back|footer-flowefront-01)[^"]*"[^>]*>/gi, "");

  // Replace any old phone/email
  c = c.replace(/92309\s*98646/g, "7045332855");
  c = c.replace(/relationship@imperialfragrances\.com/gi, "shridevfreelanceofficial@gmail.com");

  // Update footer Socials links
  c = c.replace(
    /<div class="socialIcons">[\s\S]*?<\/div>/i,
    `<div class="socialIcons" style="display:flex;gap:12px;align-items:center;">
      <a href="${IG_URL}" target="_blank" rel="noopener noreferrer" aria-label="Instagram @shridev_freelance" style="color:#fff;font-size:20px;"><i class="bi bi-instagram"></i></a>
      <a href="${WA_BASE}?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style="color:#fff;font-size:20px;"><i class="bi bi-whatsapp"></i></a>
      <a href="tel:+917045332855" aria-label="Call 7045332855" style="color:#fff;font-size:20px;"><i class="bi bi-telephone-fill"></i></a>
      <a href="mailto:shridevfreelanceofficial@gmail.com" aria-label="Email" style="color:#fff;font-size:20px;"><i class="bi bi-envelope-fill"></i></a>
    </div>`
  );

  // Replace floating Enquire Now button with Quick WhatsApp + Call + Enquire buttons
  c = c.replace(
    /<div class="fixed_btn">[\s\S]*?<\/div>/i,
    `<div class="fixed_btn" style="display:flex;flex-direction:column;gap:10px;align-items:flex-end;">
      <a href="${WA_BASE}?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:10px 16px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,0.3);">
        <i class="bi bi-whatsapp"></i><span>WhatsApp</span>
      </a>
      <a href="tel:+917045332855" style="background:#1E2436;color:#fff;padding:10px 16px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,0.3);border:1px solid #2A757B;">
        <i class="bi bi-telephone-fill"></i><span>7045332855</span>
      </a>
    </div>`
  );

  fs.writeFileSync(file, c, "utf8");
}

// 2) Homepage: remove hero-section images from Services slider (keep ONLY in hero!), keep ONLY above-footer image
let home = fs.readFileSync("public/assets/home-body.html", "utf8");
home = home.replace(
  /<div class="swiper offeringSlider">[\s\S]*?<div class="swiper-button-next"/,
  `<div class="swiper offeringSlider">
                                             <div class="swiper-wrapper">
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem" style="background:linear-gradient(155deg,#1E2436 0%,#2A757B 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);">
                                                         <span style="font-size:12px;letter-spacing:0.2em;color:#48b8c0;text-transform:uppercase;margin-bottom:8px;">Starting ₹9,000</span>
                                                         <h5>Website Development</h5>
                                                     </div>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem" style="background:linear-gradient(155deg,#1E2436 0%,#225e63 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);">
                                                         <span style="font-size:12px;letter-spacing:0.2em;color:#48b8c0;text-transform:uppercase;margin-bottom:8px;">Starting ₹45,000</span>
                                                         <h5>App Development</h5>
                                                     </div>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem" style="background:linear-gradient(155deg,#18202c 0%,#2A757B 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);">
                                                         <span style="font-size:12px;letter-spacing:0.2em;color:#48b8c0;text-transform:uppercase;margin-bottom:8px;">Custom Quote</span>
                                                         <h5>Custom Software Development</h5>
                                                     </div>
                                                 </div>
                                                 <div class="swiper-slide">
                                                     <div class="offeringItem" style="background:linear-gradient(155deg,#131b24 0%,#2A757B 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:28px;border:1px solid rgba(72,184,192,0.35);">
                                                         <span style="font-size:12px;letter-spacing:0.2em;color:#48b8c0;text-transform:uppercase;margin-bottom:8px;">Custom Quote</span>
                                                         <h5>Automation and AI Workflows</h5>
                                                     </div>
                                                 </div>
                                             </div>
                                         </div>
                                         <div class="swiper-button-next"`
);
fs.writeFileSync("public/assets/home-body.html", home, "utf8");

// 3) Offering (Services) Page: Clean pricing cards matching user's 2 reference images + Custom Software/AI WhatsApp CTA, NO hero-section images
const off = fs.readFileSync("public/assets/pages/offering.html", "utf8");
const headerEnd = off.indexOf("</header>") + "</header>".length;
const footerStart = off.indexOf("<!-- footer start -->");
const offHeader = off.slice(0, headerEnd);
const offFooter = off.slice(footerStart);

const waLink = (msg) => `${WA_BASE}?text=${encodeURIComponent(msg)}`;

const servicesBody = `
<main class="site-main" id="smooth-wrapper">
  <div id="smooth-content" style="background:linear-gradient(180deg,#0c181c 0%,#0f2228 50%,#0b1418 100%);color:#fff;">
    <section class="key_sec" style="padding:140px 20px 60px;position:relative;overflow:hidden;">
      <div style="position:absolute;inset:0;background:url('/assets/images/offering-bg/Cinematic Neon Moonlit Tech Garden.png') center/cover no-repeat;opacity:0.22;pointer-events:none;"></div>
      <div class="container text-center" style="position:relative;z-index:2;max-width:960px;">
        <span style="display:inline-block;font-size:12px;letter-spacing:0.28em;text-transform:uppercase;color:#48b8c0;margin-bottom:12px;">ShriDev Freelance &bull; Our Services</span>
        <h1 style="font-size:clamp(36px,5vw,68px);font-weight:400;margin-bottom:18px;">Transparent Packages &amp; <span style="color:#48b8c0;font-style:italic;">Custom Engineering</span></h1>
        <p style="font-size:16px;color:rgba(255,255,255,0.82);max-width:720px;margin:0 auto;">
          Websites, mobile apps, custom software, and AI automation workflows engineered with clean UX, modern UI, and performance-first architecture.
        </p>
      </div>
    </section>

    <!-- Website Development Packages (Light Card Grid matching Ref 1) -->
    <section id="website-dev" style="padding:70px 20px;background:#f4fbf9;color:#1E2436;">
      <div class="container" style="max-width:1140px;">
        <div class="text-center mb-5">
          <span style="font-size:12px;letter-spacing:0.22em;text-transform:uppercase;color:#2A757B;font-weight:600;">01 &bull; Website Development</span>
          <h2 style="font-size:clamp(28px,3.6vw,44px);color:#1E2436;margin-top:8px;">Website Development Packages</h2>
        </div>
        <div class="row g-4 align-items-stretch">
          <div class="col-lg-4">
            <div style="background:#fff;border-radius:18px;padding:34px 28px;height:100%;display:flex;flex-direction:column;box-shadow:0 12px 32px rgba(30,36,54,0.06);border:1px solid #e2ecea;">
              <h3 style="font-size:22px;font-weight:600;color:#1E2436;">Starter</h3>
              <div style="font-size:34px;font-weight:700;color:#2A757B;margin:10px 0;">₹9,000 <span style="font-size:14px;font-weight:400;color:#64748b;">/ project</span></div>
              <p style="font-size:14px;color:#475569;margin-bottom:20px;">Perfect for small businesses or portfolios looking to establish a professional online presence.</p>
              <div style="font-size:11px;letter-spacing:0.14em;font-weight:700;color:#64748b;margin-bottom:12px;">WHAT'S INCLUDED</div>
              <ul style="list-style:none;padding:0;margin:0 0 28px;display:grid;gap:10px;font-size:14px;color:#334155;">
                <li>&#10003; 1 to 5 Pages (Home, About, Services, Contact)</li>
                <li>&#10003; Mobile Responsive Design</li>
                <li>&#10003; Basic SEO Setup</li>
                <li>&#10003; Contact Form Integration</li>
                <li>&#10003; Free SSL Certificate</li>
                <li>&#10003; 1 Month Free Support</li>
              </ul>
              <a href="${waLink("Hi ShriDev Freelance, I want to choose the Website Starter Package (₹9,000).")}" target="_blank" rel="noopener noreferrer" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Choose Starter</a>
            </div>
          </div>

          <div class="col-lg-4">
            <div style="background:#0f172a;color:#fff;border-radius:18px;padding:34px 28px;height:100%;display:flex;flex-direction:column;position:relative;box-shadow:0 20px 44px rgba(15,23,42,0.28);border:2px solid #2A757B;">
              <span style="position:absolute;top:14px;right:18px;background:#2A757B;color:#fff;font-size:11px;font-weight:600;padding:4px 12px;border-radius:999px;">Most Popular</span>
              <h3 style="font-size:22px;font-weight:600;color:#fff;">Professional</h3>
              <div style="font-size:34px;font-weight:700;color:#48b8c0;margin:10px 0;">₹35,000 <span style="font-size:14px;font-weight:400;color:#94a3b8;">/ project</span></div>
              <p style="font-size:14px;color:#cbd5e1;margin-bottom:20px;">Ideal for growing businesses needing a dynamic, custom designed, and feature-rich website.</p>
              <div style="font-size:11px;letter-spacing:0.14em;font-weight:700;color:#94a3b8;margin-bottom:12px;">WHAT'S INCLUDED</div>
              <ul style="list-style:none;padding:0;margin:0 0 28px;display:grid;gap:10px;font-size:14px;color:#e2e8f0;">
                <li>&#10003; Up to 15 Pages</li>
                <li>&#10003; Custom UI/UX Design</li>
                <li>&#10003; Advanced SEO &amp; Analytics</li>
                <li>&#10003; CMS Integration (Blog/Portfolio)</li>
                <li>&#10003; Social Media Integrations</li>
                <li>&#10003; Speed Optimization</li>
              </ul>
              <a href="${waLink("Hi ShriDev Freelance, I want to choose the Website Professional Package (₹35,000).")}" target="_blank" rel="noopener noreferrer" style="margin-top:auto;background:#2A757B;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Choose Professional</a>
            </div>
          </div>

          <div class="col-lg-4">
            <div style="background:#fff;border-radius:18px;padding:34px 28px;height:100%;display:flex;flex-direction:column;box-shadow:0 12px 32px rgba(30,36,54,0.06);border:1px solid #e2ecea;">
              <h3 style="font-size:22px;font-weight:600;color:#1E2436;">E-Commerce</h3>
              <div style="font-size:34px;font-weight:700;color:#2A757B;margin:10px 0;">₹60,000+ <span style="font-size:14px;font-weight:400;color:#64748b;">/ project</span></div>
              <p style="font-size:14px;color:#475569;margin-bottom:20px;">Comprehensive online store setup with payment gateways, product management, and robust security.</p>
              <div style="font-size:11px;letter-spacing:0.14em;font-weight:700;color:#64748b;margin-bottom:12px;">WHAT'S INCLUDED</div>
              <ul style="list-style:none;padding:0;margin:0 0 28px;display:grid;gap:10px;font-size:14px;color:#334155;">
                <li>&#10003; Unlimited Product Listings</li>
                <li>&#10003; Secure Payment Gateway</li>
                <li>&#10003; User Accounts &amp; Dashboards</li>
                <li>&#10003; Inventory Management</li>
                <li>&#10003; Order Tracking System</li>
                <li>&#10003; Premium Theme &amp; Customization</li>
                <li>&#10003; 6 Months Priority Support</li>
              </ul>
              <a href="${waLink("Hi ShriDev Freelance, I want to choose the E-Commerce Website Package (₹60,000+).")}" target="_blank" rel="noopener noreferrer" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Choose E-Commerce</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- App Development Packages (Dark Card Grid matching Ref 2) -->
    <section id="app-dev" style="padding:80px 20px;background:#0b1218;color:#fff;">
      <div class="container" style="max-width:1140px;">
        <div class="text-center mb-5">
          <span style="font-size:12px;letter-spacing:0.22em;text-transform:uppercase;color:#48b8c0;font-weight:600;">02 &bull; App Development</span>
          <h2 style="font-size:clamp(28px,3.6vw,44px);color:#fff;margin-top:8px;">Mobile App Development Packages</h2>
        </div>
        <div class="row g-4 align-items-stretch">
          <div class="col-lg-4">
            <div style="background:#111b24;border-radius:18px;padding:34px 28px;height:100%;display:flex;flex-direction:column;border:1px solid rgba(72,184,192,0.2);">
              <h3 style="font-size:22px;font-weight:600;color:#fff;">MVP Starter</h3>
              <div style="font-size:34px;font-weight:700;color:#48b8c0;margin:10px 0;">₹45,000 <span style="font-size:14px;font-weight:400;color:#94a3b8;">/ project</span></div>
              <p style="font-size:14px;color:#cbd5e1;margin-bottom:20px;">Minimum Viable Product to test your idea in the market quickly with essential features.</p>
              <div style="font-size:11px;letter-spacing:0.14em;font-weight:700;color:#94a3b8;margin-bottom:12px;">INCLUDED FEATURES</div>
              <ul style="list-style:none;padding:0;margin:0 0 28px;display:grid;gap:10px;font-size:14px;color:#e2e8f0;">
                <li>&#10003; Single Platform (Android or iOS)</li>
                <li>&#10003; Core Feature Implementation</li>
                <li>&#10003; Basic User Authentication</li>
                <li>&#10003; Standard UI Components</li>
                <li>&#10003; Firebase Backend Integration</li>
                <li>&#10003; 1 Month Maintenance</li>
              </ul>
              <a href="${waLink("Hi ShriDev Freelance, I want to select the MVP Starter App Package (₹45,000).")}" target="_blank" rel="noopener noreferrer" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;border:1px solid #2A757B;">Select MVP Starter</a>
            </div>
          </div>

          <div class="col-lg-4">
            <div style="background:#102229;border-radius:18px;padding:34px 28px;height:100%;display:flex;flex-direction:column;position:relative;border:2px solid #2A757B;box-shadow:0 20px 44px rgba(42,117,123,0.22);">
              <span style="position:absolute;top:14px;right:18px;background:#2A757B;color:#fff;font-size:11px;font-weight:600;padding:4px 12px;border-radius:999px;">Ultimate Value</span>
              <h3 style="font-size:22px;font-weight:600;color:#fff;">Cross Platform</h3>
              <div style="font-size:34px;font-weight:700;color:#48b8c0;margin:10px 0;">₹85,000 <span style="font-size:14px;font-weight:400;color:#94a3b8;">/ project</span></div>
              <p style="font-size:14px;color:#cbd5e1;margin-bottom:20px;">High-performance React Native application simultaneously built for both iOS and Android.</p>
              <div style="font-size:11px;letter-spacing:0.14em;font-weight:700;color:#94a3b8;margin-bottom:12px;">INCLUDED FEATURES</div>
              <ul style="list-style:none;padding:0;margin:0 0 28px;display:grid;gap:10px;font-size:14px;color:#e2e8f0;">
                <li>&#10003; Both Android &amp; iOS Platforms</li>
                <li>&#10003; Custom UI/UX Animations</li>
                <li>&#10003; Advanced API Integrations</li>
                <li>&#10003; Push Notifications</li>
                <li>&#10003; Offline Support</li>
                <li>&#10003; App Store &amp; Play Store Setup</li>
                <li>&#10003; 3 Months Maintenance</li>
              </ul>
              <a href="${waLink("Hi ShriDev Freelance, I want to select the Cross Platform App Package (₹85,000).")}" target="_blank" rel="noopener noreferrer" style="margin-top:auto;background:#2A757B;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;">Select Cross Platform</a>
            </div>
          </div>

          <div class="col-lg-4">
            <div style="background:#111b24;border-radius:18px;padding:34px 28px;height:100%;display:flex;flex-direction:column;border:1px solid rgba(72,184,192,0.2);">
              <h3 style="font-size:22px;font-weight:600;color:#fff;">Enterprise Level</h3>
              <div style="font-size:34px;font-weight:700;color:#48b8c0;margin:10px 0;">₹1,50,000+ <span style="font-size:14px;font-weight:400;color:#94a3b8;">/ project</span></div>
              <p style="font-size:14px;color:#cbd5e1;margin-bottom:20px;">Highly scalable, secure, and robust application ecosystem with a custom backend panel.</p>
              <div style="font-size:11px;letter-spacing:0.14em;font-weight:700;color:#94a3b8;margin-bottom:12px;">INCLUDED FEATURES</div>
              <ul style="list-style:none;padding:0;margin:0 0 28px;display:grid;gap:10px;font-size:14px;color:#e2e8f0;">
                <li>&#10003; Everything in Cross Platform</li>
                <li>&#10003; Dedicated Custom Backend</li>
                <li>&#10003; Complex State Management</li>
                <li>&#10003; Third-party Hardware Integration</li>
                <li>&#10003; High-grade Security Protocols</li>
                <li>&#10003; Dedicated Admin Dashboard</li>
                <li>&#10003; 6 Months Priority Support</li>
              </ul>
              <a href="${waLink("Hi ShriDev Freelance, I want to select the Enterprise Level App Package (₹1,50,000+).")}" target="_blank" rel="noopener noreferrer" style="margin-top:auto;background:#1E2436;color:#fff;text-align:center;padding:13px 20px;border-radius:999px;font-weight:600;text-decoration:none;border:1px solid #2A757B;">Select Enterprise Level</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Custom Software & Automation/AI Workflows -->
    <section id="custom-software" style="padding:80px 20px;background:linear-gradient(135deg,#1E2436 0%,#14383c 100%);color:#fff;">
      <div class="container" style="max-width:1140px;">
        <div class="row g-4">
          <div class="col-lg-6">
            <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(72,184,192,0.3);border-radius:18px;padding:36px;height:100%;">
              <span style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#48b8c0;">03 &bull; Custom Software Development</span>
              <h3 style="font-size:28px;margin:10px 0 14px;color:#fff;">Custom Software &amp; Admin Systems</h3>
              <p style="color:rgba(255,255,255,0.82);font-size:15px;line-height:1.7;">
                Tailored ERP dashboards, booking &amp; billing systems, CRM portals, inventory tools, and PostgreSQL/Prisma cloud backends built specifically for your workflow.
              </p>
              <p style="color:#48b8c0;font-weight:600;margin:16px 0 22px;">Pricing: Based on Requirements</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;">
                <a href="${waLink("Hi ShriDev Freelance, I am interested in Custom Software Development. Let's discuss my requirements.")}" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:8px;"><i class="bi bi-whatsapp"></i> WhatsApp Us</a>
                <a href="/contact-us" style="background:#2A757B;color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;text-decoration:none;">Contact Us</a>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(72,184,192,0.3);border-radius:18px;padding:36px;height:100%;">
              <span style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#48b8c0;">04 &bull; Automation &amp; AI Workflows</span>
              <h3 style="font-size:28px;margin:10px 0 14px;color:#fff;">Automation &amp; AI Workflows</h3>
              <p style="color:rgba(255,255,255,0.82);font-size:15px;line-height:1.7;">
                Automate repetitive operations with WhatsApp/email lead pipelines, AI chatbots, webhook orchestrations, and automated reporting so your team focuses on growth.
              </p>
              <p style="color:#48b8c0;font-weight:600;margin:16px 0 22px;">Pricing: Based on Requirements</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;">
                <a href="${waLink("Hi ShriDev Freelance, I am interested in Automation and AI Workflows. Let's discuss my requirements.")}" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;gap:8px;"><i class="bi bi-whatsapp"></i> WhatsApp Us</a>
                <a href="/contact-us" style="background:#2A757B;color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;text-decoration:none;">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div style="width:100%;overflow:hidden;">
      <img src="/assets/images/above-footer/Teal Tech Workflow Collaboration.png" alt="ShriDev Freelance Collaboration" style="width:100%;height:auto;display:block;object-fit:cover;" />
    </div>
`;

fs.writeFileSync("public/assets/pages/offering.html", offHeader + servicesBody + offFooter, "utf8");

// 4) About Us Page: Founder details (no What We Do) + Navi Mumbai area labels above 3D Earth
let abt = fs.readFileSync("public/assets/pages/about-us.html", "utf8");
abt = abt.replace(
  /<div class="perfume_manufracturerContent">[\s\S]*?<\/div>/i,
  `<div class="perfume_manufracturerContent">
                        <span style="display:inline-block;font-size:12px;letter-spacing:0.25em;text-transform:uppercase;color:#48b8c0;margin-bottom:10px;">Founder</span>
                        <h2>Shrikesh Shetty</h2>
                        <p style="font-size:16px;color:#48b8c0;margin-bottom:14px;">B.Sc Graduate &bull; MCA Student</p>
                        <p>Passionate full-stack developer and founder of ShriDev Freelance, building modern websites, mobile apps, custom software, and AI automation systems.</p>
                        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;">
                            <a href="${PORTFOLIO_URL}" target="_blank" rel="noopener noreferrer" style="background:#2A757B;color:#fff;padding:11px 22px;border-radius:999px;font-weight:600;text-decoration:none;">View Portfolio</a>
                            <a href="tel:+917045332855" style="background:#1E2436;color:#fff;padding:11px 22px;border-radius:999px;font-weight:600;text-decoration:none;border:1px solid #48b8c0;">Call: 7045332855</a>
                            <a href="${WA_BASE}?text=Hi%20Shrikesh%2C%20I%20visited%20ShriDev%20Freelance%20and%20want%20to%20connect." target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#fff;padding:11px 22px;border-radius:999px;font-weight:600;text-decoration:none;">WhatsApp</a>
                        </div>
                        <p style="margin-top:16px;font-size:14px;color:rgba(255,255,255,0.8);">Email: <a href="mailto:shridevfreelanceofficial@gmail.com" style="color:#48b8c0;">shridevfreelanceofficial@gmail.com</a></p>
                    </div>`
);

// Place clean Navi Mumbai area text pills right above #earthContainer
abt = abt.replace(
  /<div([^>]*)id="earthContainer"/i,
  `<div class="text-center mb-4" style="position:relative;z-index:4;">
     <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:780px;margin:0 auto;">
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Panvel</span>
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Kamothe</span>
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Mansarovar</span>
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Kharghar</span>
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Belapur</span>
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Seawoods</span>
       <span style="padding:7px 16px;border-radius:999px;background:rgba(42,117,123,0.28);border:1px solid #48b8c0;color:#fff;font-size:13px;">Nerul</span>
     </div>
   </div>
   <div$1id="earthContainer"`
);

fs.writeFileSync("public/assets/pages/about-us.html", abt, "utf8");

// 5) Add Mansarovar to createPins() in custom.js & remove country pin sprite clutter if needed (keep pins clean)
let js = fs.readFileSync("public/assets/js/custom.js", "utf8");
js = js.replace(
  /function createPins\(\)\s*\{[\s\S]*?\n\s*\}/,
  `function createPins() {
    addPin(18.9894, 73.1175, "Panvel", "in");
    addPin(19.0166, 73.0956, "Kamothe", "in");
    addPin(19.0175, 73.0810, "Mansarovar", "in");
    addPin(19.0473, 73.0699, "Kharghar", "in");
    addPin(19.0237, 73.0404, "Belapur", "in");
    addPin(19.0219, 73.0185, "Seawoods", "in");
    addPin(19.0338, 73.0196, "Nerul", "in");
  }`
);
fs.writeFileSync("public/assets/js/custom.js", js, "utf8");

console.log("Applied all user specs cleanly!");
