import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="subjects" class="section-pad">
      <div class="container-xl">
        <div class="section-label">CURRICULUM</div>
        <h2 class="section-title">Subjects We Cover</h2>

        <div class="row g-3 mt-4">
          <div class="col-6 col-md-4" *ngFor="let s of subjects">
            <div class="subj-card h-100">
              <i [class]="'bi ' + s.icon + ' subj-icon'" [style.color]="s.color"></i>
              <h6>{{ s.title }}</h6>
              <p>{{ s.topics }}</p>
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
    .subj-card {
      background: rgba(30, 41, 59, 0.6);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 14px; padding: 24px 18px; text-align: center;
      transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
    }
    .subj-card:hover { transform: translateY(-5px); border-color: rgba(6,182,212,0.3); box-shadow: 0 12px 30px rgba(0,0,0,0.3); }
    .subj-icon { font-size: 2rem; display: block; margin-bottom: 12px; }
    .subj-card h6 { font-family: 'Outfit', sans-serif; font-weight: 700; font-size: 1rem; color: #f1f5f9; margin-bottom: 6px; }
    .subj-card p { font-size: 0.78rem; color: #64748b; line-height: 1.5; margin: 0; }
  `]
})
export class SubjectsComponent {
  subjects = [
    { title: 'Physics',        icon: 'bi-lightning-charge-fill', color: '#22d3ee', topics: 'Mechanics · Optics · Modern Physics · Thermodynamics' },
    { title: 'Chemistry',      icon: 'bi-capsule',               color: '#facc15', topics: 'Organic · Inorganic · Physical · Biochemistry' },
    { title: 'Botany',         icon: 'bi-tree-fill',             color: '#4ade80', topics: 'Cell Biology · Genetics · Plant Physiology · Ecology' },
    { title: 'Zoology',        icon: 'bi-heart-fill',            color: '#f87171', topics: 'Human Physiology · Evolution · Reproduction · Immunity' },
    { title: 'NCERT Mastery',  icon: 'bi-book-fill',             color: '#60a5fa', topics: 'Line-by-line NCERT analysis mapped to NEET questions' },
    { title: 'PYQ Analysis',   icon: 'bi-rulers',                color: '#c084fc', topics: '15 years of past year question pattern decoding' },
  ];
}
