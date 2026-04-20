import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="features" class="section-pad">
      <div class="container-xl">
        <div class="section-label">WHY CHOOSE US</div>
        <h2 class="section-title">Engineered for NEET Excellence</h2>
        <p class="section-sub">MedX combines cutting-edge pedagogy with deep exam intelligence covering Physics, Chemistry, and Biology.</p>

        <div class="row g-3 mt-4">
          <div class="col-sm-6 col-lg-3" *ngFor="let f of features">
            <div class="feat-card h-100">
              <div class="feat-icon" [ngClass]="f.iconBg">
                <i [class]="'bi ' + f.icon"></i>
              </div>
              <h5>{{ f.title }}</h5>
              <p>{{ f.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .section-pad { padding: 70px 0; }
    .section-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 3px; color: #06b6d4; text-transform: uppercase; margin-bottom: 10px; }
    .section-title { font-family: 'Outfit', sans-serif; font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; color: #f1f5f9; margin-bottom: 10px; }
    .section-sub { font-size: 0.95rem; color: #94a3b8; max-width: 580px; line-height: 1.7; }
    .feat-card {
      background: rgba(30,41,59,0.7);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 16px; padding: 24px 20px;
      transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
    }
    .feat-card:hover { transform: translateY(-6px); border-color: rgba(6,182,212,0.4); box-shadow: 0 16px 40px rgba(6,182,212,0.1); }
    .feat-icon {
      width: 44px; height: 44px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem; margin-bottom: 14px;
    }
    .icon-blue  { background: rgba(59,130,246,0.15); color: #60a5fa; }
    .icon-cyan  { background: rgba(6,182,212,0.15);  color: #22d3ee; }
    .icon-orange{ background: rgba(249,115,22,0.15); color: #fb923c; }
    .icon-gold  { background: rgba(234,179,8,0.15);  color: #facc15; }
    .feat-card h5 { font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 700; color: #f1f5f9; margin-bottom: 8px; }
    .feat-card p { font-size: 0.85rem; color: #94a3b8; line-height: 1.6; margin: 0; }
  `]
})
export class FeaturesComponent {
  features = [
    { title: 'Expert Faculty',       desc: 'IIT & AIIMS alumni with 10+ years of NEET coaching experience', icon: 'bi-mortarboard-fill', iconBg: 'icon-blue' },
    { title: 'AI-Powered Analytics', desc: 'Personalised performance tracking and weakness identification',  icon: 'bi-graph-up-arrow',   iconBg: 'icon-cyan' },
    { title: 'Daily Practice Tests', desc: '3000+ NEET-pattern questions with detailed solution videos',     icon: 'bi-journal-check',    iconBg: 'icon-orange' },
    { title: 'Proven Results',       desc: 'Consistent top-100 AIR selections since 2009',                  icon: 'bi-trophy-fill',      iconBg: 'icon-gold' },
  ];
}
