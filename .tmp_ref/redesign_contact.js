const fs = require("fs");

// 1) Replace <section class="contact-frm-sec">...</section> in contact-us.html
let con = fs.readFileSync("public/assets/pages/contact-us.html", "utf8");

const newContactForm = `<section class="contact-frm-sec shridev-contact-section">
        <div class="container" style="max-width:960px;">
            <div class="shridev-contact-card">
                <div class="row g-0">
                    <div class="col-lg-5 shridev-contact-aside">
                        <span class="sc-badge">ShriDev Freelance</span>
                        <h2>Let’s Build Something Extraordinary</h2>
                        <p>Tell us about your website, mobile app, custom software, or AI automation requirements and we’ll respond promptly.</p>
                        <div class="sc-info-list">
                            <a href="tel:+917045332855" class="sc-info-item">
                                <i class="bi bi-telephone-fill"></i>
                                <span>+91 7045332855</span>
                            </a>
                            <a href="mailto:shridevfreelanceofficial@gmail.com" class="sc-info-item">
                                <i class="bi bi-envelope-fill"></i>
                                <span>shridevfreelanceofficial@gmail.com</span>
                            </a>
                            <a href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" class="sc-info-item">
                                <i class="bi bi-whatsapp"></i>
                                <span>Chat on WhatsApp</span>
                            </a>
                            <a href="https://www.instagram.com/shridev_freelance?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" class="sc-info-item">
                                <i class="bi bi-instagram"></i>
                                <span>@shridev_freelance</span>
                            </a>
                        </div>
                    </div>

                    <div class="col-lg-7 shridev-contact-form-wrap">
                        <form id="contactFormPage" onsubmit="event.preventDefault(); var n=document.getElementById('page_name').value.trim(); var p=document.getElementById('page_phone').value.trim(); var e=document.getElementById('page_email').value.trim(); var s=document.getElementById('page_subject').value.trim(); var m=document.getElementById('page_message').value.trim(); var msgEl=this.querySelector('.msg'); if(!n||!p||!e||!s||!m){ msgEl.innerHTML='<p style=color:#bc2130;font-weight:600;margin-top:12px;>Please fill in all fields before submitting.</p>'; return; } var waText=encodeURIComponent('Hi ShriDev Freelance,\\nName: '+n+'\\nPhone: '+p+'\\nEmail: '+e+'\\nSubject: '+s+'\\nMessage: '+m); msgEl.innerHTML='<p style=color:#2A757B;font-weight:600;margin-top:12px;>Thank you, '+n+'! Opening WhatsApp to complete your enquiry...</p>'; window.open('https://wa.me/917045332855?text='+waText, '_blank');">
                            <div class="sc-group-label">CONTACT</div>
                            <div class="row g-3 mb-4">
                                <div class="col-12">
                                    <input type="text" class="form-control sc-input" name="name" id="page_name" placeholder="Name" required />
                                </div>
                                <div class="col-md-6">
                                    <input type="tel" class="form-control sc-input" name="phone" id="page_phone" placeholder="Phone No" required />
                                </div>
                                <div class="col-md-6">
                                    <input type="email" class="form-control sc-input" name="email" id="page_email" placeholder="Email" required />
                                </div>
                            </div>

                            <div class="sc-group-label">ENQUIRY</div>
                            <div class="row g-3 mb-4">
                                <div class="col-12">
                                    <input type="text" class="form-control sc-input" name="subject" id="page_subject" placeholder="Subject" required />
                                </div>
                                <div class="col-12">
                                    <textarea class="form-control sc-input sc-textarea" name="message" id="page_message" rows="4" placeholder="How may we help you?" required></textarea>
                                </div>
                            </div>

                            <button type="submit" class="sc-submit-btn">
                                <span>Send Enquiry</span>
                                <i class="bi bi-arrow-right"></i>
                            </button>
                            <div class="msg"></div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>`;

con = con.replace(/<section class="contact-frm-sec[\s\S]*?<\/section>/i, newContactForm);
fs.writeFileSync("public/assets/pages/contact-us.html", con, "utf8");

// 2) Add clean modern styling for shridev-contact-section in contact.css (override old contact-frm-bg.png shape!)
let ccss = fs.readFileSync("public/assets/css/contact.css", "utf8");
ccss += `
/* Modern ShriDev Contact Form Override (removes old contact-frm-bg.png shape) */
.contact-frm-sec.shridev-contact-section {
  background: linear-gradient(155deg, #eef6f5 0%, #dceceb 100%) !important;
  background-image: none !important;
  padding: 130px 16px 80px !important;
  min-height: auto !important;
}
.contact-frm-sec.shridev-contact-section::before,
.contact-frm-sec.shridev-contact-section::after {
  display: none !important;
}
.shridev-contact-card {
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(30, 36, 54, 0.14);
  background: #ffffff;
  border: 1px solid rgba(42, 117, 123, 0.2);
}
.shridev-contact-aside {
  background: linear-gradient(160deg, #1E2436 0%, #2A757B 100%);
  color: #ffffff;
  padding: 42px 34px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.shridev-contact-aside .sc-badge {
  display: inline-block;
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #a7f3d0;
  margin-bottom: 12px;
  font-weight: 600;
}
.shridev-contact-aside h2 {
  font-size: clamp(26px, 3vw, 34px);
  color: #ffffff;
  font-weight: 600;
  margin-bottom: 14px;
}
.shridev-contact-aside p {
  font-size: 14px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 26px;
}
.sc-info-list {
  display: grid;
  gap: 14px;
}
.sc-info-item {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
  padding: 10px 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08);
  transition: background 0.25s ease;
}
.sc-info-item:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}
.shridev-contact-form-wrap {
  padding: 42px 36px;
  background: #ffffff;
}
.shridev-contact-form-wrap form {
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  background: transparent !important;
}
.sc-group-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #2A757B;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.sc-input {
  width: 100%;
  padding: 13px 16px !important;
  border-radius: 10px !important;
  border: 1.5px solid #cbd5e1 !important;
  background: #f8fbfb !important;
  color: #000000 !important;
  font-size: 15px !important;
  font-weight: 500 !important;
}
.sc-input::placeholder {
  color: #000000 !important;
  opacity: 0.72 !important;
}
.sc-input:focus {
  border-color: #2A757B !important;
  background: #ffffff !important;
  color: #000000 !important;
  box-shadow: 0 0 0 3px rgba(42, 117, 123, 0.15) !important;
  outline: none !important;
}
.sc-textarea {
  resize: vertical;
  min-height: 115px;
}
.sc-submit-btn {
  width: 100%;
  padding: 14px 24px !important;
  border-radius: 999px !important;
  background: #2A757B !important;
  color: #ffffff !important;
  font-size: 15px !important;
  font-weight: 600 !important;
  border: none !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: background 0.25s ease, transform 0.2s ease !important;
}
.sc-submit-btn:hover {
  background: #1E2436 !important;
  transform: translateY(-2px);
}
@media (max-width: 767px) {
  .shridev-contact-aside,
  .shridev-contact-form-wrap {
    padding: 28px 20px !important;
  }
}
`;
fs.writeFileSync("public/assets/css/contact.css", ccss, "utf8");
console.log("Redesigned Contact Us form cleanly!");
