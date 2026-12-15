const fs = require("fs");

// 1) Clean up About Us: keep header, loader, .theLegend (9:16 video), clean Founder section, above-footer image, and footer
let abt = fs.readFileSync("public/assets/pages/about-us.html", "utf8");

const legendEnd = abt.indexOf("</section>", abt.indexOf('class="theLegend"')) + "</section>".length;
const footerStart = abt.indexOf("<!-- footer start -->");

const beforeFounder = abt.slice(0, legendEnd);
const afterFounder = abt.slice(footerStart);

const founderSection = `
        <section class="founder-clean-sec" style="position:relative;z-index:4;background:#ffffff;padding:90px 20px;">
            <div class="container" style="max-width:1100px;">
                <div class="row align-items-center g-5">
                    <div class="col-lg-5 text-center">
                        <img src="/assets/images/founder/founder.jpg" alt="Shrikesh Shetty - Founder of ShriDev Freelance" style="width:100%;max-width:400px;height:460px;object-fit:cover;border-radius:20px;box-shadow:0 24px 50px rgba(30,36,54,0.16);border:3px solid rgba(42,117,123,0.25);" />
                    </div>
                    <div class="col-lg-7">
                        <span style="display:inline-block;font-size:12px;letter-spacing:0.25em;text-transform:uppercase;color:#2A757B;font-weight:700;margin-bottom:10px;">Founder &bull; ShriDev Freelance</span>
                        <h2 style="font-size:clamp(32px,4vw,52px);color:#1E2436;font-weight:600;margin-bottom:8px;">Shrikesh Shetty</h2>
                        <p style="font-size:17px;color:#2A757B;font-weight:600;margin-bottom:18px;">B.Sc Graduate &bull; MCA Student</p>
                        <p style="font-size:16px;line-height:1.75;color:#475569;margin-bottom:26px;">
                            Passionate full-stack developer and founder of ShriDev Freelance. We engineer high-performance websites, mobile apps, custom software, and AI automation workflows for businesses and growing brands across Panvel, Kamothe, Kharghar, Belapur, Seawoods, Nerul, and beyond.
                        </p>
                        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:22px;">
                            <a href="https://shrikeshshettyportfolio.vercel.app/" target="_blank" rel="noopener noreferrer" style="background:#2A757B;color:#ffffff;padding:12px 24px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;display:inline-flex;align-items:center;gap:8px;">
                                <i class="bi bi-globe2"></i><span>View Portfolio</span>
                            </a>
                            <a href="tel:+917045332855" style="background:#1E2436;color:#ffffff;padding:12px 24px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;display:inline-flex;align-items:center;gap:8px;">
                                <i class="bi bi-telephone-fill"></i><span>7045332855</span>
                            </a>
                            <a href="https://wa.me/917045332855?text=Hi%20Shrikesh%2C%20I%20visited%20ShriDev%20Freelance%20and%20want%20to%20connect." target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#ffffff;padding:12px 24px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;display:inline-flex;align-items:center;gap:8px;">
                                <i class="bi bi-whatsapp"></i><span>WhatsApp</span>
                            </a>
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:20px;font-size:14px;color:#1E2436;padding-top:16px;border-top:1px solid #e2e8f0;">
                            <span><strong>Email:</strong> <a href="mailto:shridevfreelanceofficial@gmail.com" style="color:#2A757B;text-decoration:none;">shridevfreelanceofficial@gmail.com</a></span>
                            <span><strong>Phone:</strong> <a href="tel:+917045332855" style="color:#2A757B;text-decoration:none;">+91 7045332855</a></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div style="width:100%;overflow:hidden;position:relative;z-index:4;">
            <img src="/assets/images/above-footer/Teal Tech Workflow Collaboration.png" alt="ShriDev Freelance Collaboration" style="width:100%;height:auto;display:block;object-fit:cover;" />
        </div>
`;

fs.writeFileSync("public/assets/pages/about-us.html", beforeFounder + founderSection + afterFounder, "utf8");
console.log("Updated About Us with clean Founder section -> Above-Footer -> Footer.");
