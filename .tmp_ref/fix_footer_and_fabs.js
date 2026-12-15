const fs = require("fs");
const path = require("path");

const WA_URL = "https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project.";
const IG_URL = "https://www.instagram.com/shridev_freelance?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==";

const cleanFooter = `<footer class="footerArea">
    <div class="container">
        <div class="row">
            <div class="col-md-12">
                <div class="footerContentWrapper">
                    <div class="footerContents">
                        <h4>Our Services <img src="/assets/images/arrowdown.svg" alt="arrowdown"></h4>
                        <ul class="footerNav">
                            <li><a href="/offering?text=1">Website Development</a></li>
                            <li><a href="/offering?text=2">App Development</a></li>
                            <li><a href="/offering?text=3">Custom Software Development</a></li>
                            <li><a href="/offering?text=4">Automation and AI Workflows</a></li>
                        </ul>
                    </div>

                    <div class="footerContents">
                        <h4>Know Us <img src="/assets/images/arrowdown.svg" alt="arrowdown"></h4>
                        <ul class="footerNav">
                            <li><a href="/about-us">About Us</a></li>
                            <li><a href="/contact-us">Contact Us</a></li>
                        </ul>
                    </div>

                    <div class="footerContents">
                        <h4>Socials</h4>
                        <ul class="socialNav">
                            <li>
                                <a href="${IG_URL}" target="_blank" rel="noopener noreferrer" aria-label="Instagram @shridev_freelance"><i class="bi bi-instagram"></i></a>
                            </li>
                            <li>
                                <a href="${WA_URL}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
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

const circleFabs = `<div class="fixed_btn" style="display:flex;flex-direction:column;gap:12px;align-items:center;">
      <a href="${WA_URL}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp ShriDev Freelance" class="fab-circle fab-whatsapp">
        <i class="bi bi-whatsapp"></i>
      </a>
      <a href="tel:+917045332855" aria-label="Call 7045332855" title="Call 7045332855" class="fab-circle fab-call">
        <i class="bi bi-telephone-fill"></i>
      </a>
    </div>`;

const htmlFiles = [
  "public/assets/home-body.html",
  ...fs.readdirSync("public/assets/pages")
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join("public/assets/pages", f)),
];

for (const file of htmlFiles) {
  let c = fs.readFileSync(file, "utf8");
  c = c.replace(/<footer class="footerArea">[\s\S]*?<\/footer>/i, cleanFooter);
  c = c.replace(/<div class="fixed_btn"[\s\S]*?<\/div>/i, circleFabs);
  fs.writeFileSync(file, c, "utf8");
}

// Update style.css for darker footer & circular quick WhatsApp/Call buttons
let css = fs.readFileSync("public/assets/css/style.css", "utf8");
css += `
/* Darker Footer Area */
.footerArea {
  background: #0c1519 !important;
  color: #ffffff !important;
  border-top: 1px solid rgba(72, 184, 192, 0.2) !important;
}
.footerArea h4,
.footerArea .footerNav li a,
.footerArea .copyRightText p {
  color: #ffffff !important;
}
.footerArea .footerNav li a:hover,
.footerArea .socialNav li a:hover {
  color: #48b8c0 !important;
}
.footerArea .socialNav li a {
  color: #ffffff !important;
  border-color: rgba(72, 184, 192, 0.4) !important;
}

/* Circular WhatsApp & Call Quick Buttons */
.fixed_btn a.fab-circle {
  width: 52px !important;
  height: 52px !important;
  padding: 0 !important;
  border-radius: 50% !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  font-size: 22px !important;
  color: #ffffff !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.32) !important;
  text-decoration: none !important;
}
.fixed_btn a.fab-whatsapp {
  background: #25D366 !important;
}
.fixed_btn a.fab-call {
  background: #1E2436 !important;
  border: 2px solid #2A757B !important;
}
`;
fs.writeFileSync("public/assets/css/style.css", css, "utf8");

console.log("Updated Footer & circular FABs in", htmlFiles.length, "HTML files.");
