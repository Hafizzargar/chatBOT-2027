import { Component } from '@angular/core';

@Component({
  selector: 'app-cta-footer',
  standalone: true,
  template: `
    <!-- CTA -->
    <section class="cta-section">
      <div class="container-xl text-center">
        <h2>Your Medical Dream Starts <span class="text-gradient">Here</span></h2>
        <p>Limited seats available for 2024–25 batches. Register today and secure your future.</p>
        <div class="d-flex gap-3 justify-content-center flex-wrap mt-4">
          <a href="#courses" class="btn-primary-pill">View All Batches</a>
          <a href="tel:+91XXXXXXXXXX" class="btn-outline-pill">
            <i class="bi bi-telephone-fill me-1"></i> Talk to Counsellor
          </a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="medx-footer">
      <div class="container-xl">

        <!-- Top row: Brand + Nav -->
        <div class="footer-top">
          <div class="footer-brand-col">
            <div class="footer-brand"><span class="text-gradient">MedX</span> Institute</div>
            <p class="footer-tagline">India's Premier NEET Coaching Center</p>
          </div>
          <div class="footer-nav">
            <div class="footer-nav-group">
              <div class="footer-nav-title">Quick Links</div>
              <a href="#home">Home</a>
              <a href="#features">About Us</a>
              <a href="#courses">Fee Structure</a>
              <a href="#subjects">Subjects</a>
            </div>
            <div class="footer-nav-group">
              <div class="footer-nav-title">Contact Us</div>
              <!-- <a >
                <i class="bi bi-envelope-fill me-1"></i> 
              </a> -->
           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3340.6241733481675!2d75.5454955!3d33.1452368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391da5412edec839%3A0xc552271bb899f60c!2sHDFC%20Bank!5e0!3m2!1sen!2sin!4v1776633001371!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>

        <!-- Google Maps Embed -->
        <!-- <div class="map-wrapper">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.8!2d74.7973!3d34.0837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e185da28a4dd8f%3A0x5e43c3e0b48cef91!2sMedX%20Institute!5e0!3m2!1sen!2sin!4v1713500000000!5m2!1sen!2sin"
            width="100%" height="200" style="border:0;" allowfullscreen="" loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div> -->

        <!-- Bottom row -->
        <div class="footer-bottom">
          <div class="footer-copy">© 2024 MedX Institute. All rights reserved.</div>
          <div class="footer-social">
            <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
            <a href="#" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
          </div>
        </div>

      </div>
    </footer>
  `,
  styles: [`
    /* ── CTA ── */
    .cta-section {
      padding: 80px 0;
      background: linear-gradient(135deg, rgba(6,182,212,0.07) 0%, rgba(59,130,246,0.07) 100%);
      border-top: 1px solid rgba(6,182,212,0.1);
      border-bottom: 1px solid rgba(59,130,246,0.1);
    }
    .cta-section h2 {
      font-family: 'Outfit', sans-serif;
      font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 800; margin-bottom: 12px;
    }
    .cta-section p { font-size: 0.95rem; color: #94a3b8; }

    .text-gradient {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .btn-primary-pill {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      color: #fff !important; text-decoration: none;
      padding: 13px 28px; border-radius: 50px; font-size: 0.95rem; font-weight: 700;
      box-shadow: 0 6px 20px rgba(6,182,212,0.35); transition: transform 0.25s, box-shadow 0.25s;
    }
    .btn-primary-pill:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(6,182,212,0.5); }
    .btn-outline-pill {
      background: transparent; color: #06b6d4 !important; text-decoration: none;
      padding: 12px 28px; border-radius: 50px; font-size: 0.95rem; font-weight: 600;
      border: 1.5px solid #06b6d4; transition: background 0.25s, transform 0.25s;
    }
    .btn-outline-pill:hover { background: rgba(6,182,212,0.08); transform: translateY(-2px); }

    /* ── Footer ── */
    .medx-footer {
      padding: 50px 0 24px;
      background: #070d1a;
      border-top: 1px solid rgba(255,255,255,0.05);
    }

    .footer-top {
      display: flex; gap: 60px; margin-bottom: 32px;
      flex-wrap: wrap;
    }

    .footer-brand-col { flex: 1; min-width: 200px; }
    .footer-brand {
      font-family: 'Outfit', sans-serif; font-size: 1.5rem; font-weight: 800;
      margin-bottom: 8px;
    }
    .footer-tagline { font-size: 0.85rem; color: #475569; margin: 0; }

    .footer-nav { display: flex; gap: 50px; flex-wrap: wrap; }
    .footer-nav-group { display: flex; flex-direction: column; gap: 10px; }
    .footer-nav-title {
      font-size: 0.72rem; font-weight: 700; letter-spacing: 2px;
      color: #06b6d4; text-transform: uppercase; margin-bottom: 2px;
    }
    .footer-nav-group a {
      color: #64748b; text-decoration: none; font-size: 0.88rem; transition: color 0.2s;
    }
    .footer-nav-group a:hover { color: #06b6d4; }

    /* ── Map ── */
    .map-wrapper {
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(6,182,212,0.15);
      margin-bottom: 28px;
      opacity: 0.88;
      transition: opacity 0.25s;
    }
    .map-wrapper:hover { opacity: 1; }

    /* ── Bottom row ── */
    .footer-bottom {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 12px;
      border-top: 1px solid rgba(255,255,255,0.05);
      padding-top: 20px;
    }
    .footer-copy { font-size: 0.78rem; color: #334155; }
    .footer-social { display: flex; gap: 14px; }
    .footer-social a {
      color: #475569; font-size: 1.1rem; transition: color 0.2s, transform 0.2s;
      text-decoration: none;
    }
    .footer-social a:hover { color: #06b6d4; transform: translateY(-2px); }

    @media (max-width: 640px) {
      .footer-top { flex-direction: column; gap: 28px; }
      .footer-nav { gap: 28px; }
    }
  `]
})
export class CtaFooterComponent {}
