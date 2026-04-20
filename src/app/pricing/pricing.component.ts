import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnrollModalComponent } from '../enroll-modal/enroll-modal.component';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, EnrollModalComponent],
  template: `
    <section id="courses" class="section-pad pricing-section">
      <div class="container-xl">
        <div class="section-label">FEE STRUCTURE 2024–25</div>
        <h2 class="section-title">Transparent, Affordable Pricing</h2>
        <p class="section-sub">One flat fee covers everything — lectures, materials, tests, and mentorship. No hidden charges, ever.</p>

        <div class="row g-3 mt-4 justify-content-center">
          <div class="col-sm-6 col-xl-3" *ngFor="let plan of plans">
            <div class="price-card h-100" [class.popular-card]="plan.popular">
              <span class="badge-popular" *ngIf="plan.popular">MOST POPULAR</span>
              <div class="price-icon"><i [class]="'bi ' + plan.icon"></i></div>
              <h5>{{ plan.title }}</h5>
              <p class="price-desc">{{ plan.desc }}</p>
              <div class="price-amt">{{ plan.price }}<span>/yr</span></div>
              <ul class="price-perks">
                <li *ngFor="let perk of plan.perks">
                  <i class="bi bi-check2-circle"></i> {{ perk }}
                </li>
              </ul>
              <button class="enroll-btn mt-auto" (click)="openModal(plan.batchKey)">
                <i class="bi bi-arrow-right-circle-fill me-1"></i> Enroll in This Batch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal -->
    <app-enroll-modal
      *ngIf="showModal"
      [selectedBatch]="selectedBatch"
      (close)="closeModal()">
    </app-enroll-modal>
  `,
  styles: [`
    .section-pad { padding: 70px 0; }
    .section-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 3px; color: #06b6d4; text-transform: uppercase; margin-bottom: 10px; }
    .section-title { font-family: 'Outfit', sans-serif; font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; color: #f1f5f9; margin-bottom: 10px; }
    .section-sub { font-size: 0.95rem; color: #94a3b8; max-width: 580px; line-height: 1.7; }
    .pricing-section {
      background: radial-gradient(ellipse at 50% 0%, rgba(6,182,212,0.06) 0%, transparent 60%), #0b1121;
    }
    .price-card {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 18px; padding: 28px 22px;
      position: relative; display: flex; flex-direction: column;
      transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
    }
    .price-card:hover { transform: translateY(-8px); border-color: rgba(6,182,212,0.35); box-shadow: 0 20px 50px rgba(6,182,212,0.12); }
    .popular-card { border-color: rgba(6,182,212,0.5) !important; box-shadow: 0 0 35px rgba(6,182,212,0.1); }
    .badge-popular {
      position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      color: #fff; font-size: 0.65rem; font-weight: 800;
      letter-spacing: 1px; padding: 4px 16px; border-radius: 50px; white-space: nowrap;
    }
    .price-icon {
      width: 46px; height: 46px;
      background: rgba(6,182,212,0.12); border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.4rem; color: #06b6d4; margin-bottom: 18px;
    }
    .price-card h5 { font-family: 'Outfit', sans-serif; font-size: 1.05rem; font-weight: 700; color: #f1f5f9; margin-bottom: 8px; }
    .price-desc { font-size: 0.83rem; color: #64748b; line-height: 1.6; flex-grow: 0; margin-bottom: 18px; }
    .price-amt {
      font-family: 'Outfit', sans-serif; font-size: 2.1rem; font-weight: 800;
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
      padding-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,0.07); margin-bottom: 16px;
    }
    .price-amt span { font-size: 0.9rem; font-weight: 500; -webkit-text-fill-color: #64748b; margin-left: 4px; }
    .price-perks { list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-direction: column; gap: 9px; flex-grow: 1; }
    .price-perks li { font-size: 0.83rem; color: #94a3b8; display: flex; align-items: center; gap: 8px; }
    .price-perks li i { color: #06b6d4; font-size: 1rem; flex-shrink: 0; }

    .enroll-btn {
      width: 100%;
      background: linear-gradient(135deg, rgba(6,182,212,0.15), rgba(59,130,246,0.15));
      border: 1px solid rgba(6,182,212,0.35);
      color: #06b6d4; font-size: 0.88rem; font-weight: 700;
      padding: 11px; border-radius: 10px; cursor: pointer;
      transition: background 0.25s, transform 0.25s, box-shadow 0.25s;
    }
    .enroll-btn:hover {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      color: #fff; transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(6,182,212,0.3);
    }
  `]
})
export class PricingComponent {
  showModal = false;
  selectedBatch = '11th';

  openModal(batch: string) {
    this.selectedBatch = batch;
    this.showModal = true;
  }
  closeModal() { this.showModal = false; }

  plans = [
    {
      title: '11th Batch + NEET Prep', price: '₹20,000', icon: 'bi-virus2', batchKey: '11th',
      desc: 'Class 11 students building a rock-solid NEET foundation from Day 1.',
      perks: ['Physics, Chemistry & Biology', 'Weekly mock tests', 'Study materials included'],
      popular: true
    },
    {
      title: '12th Batch + NEET Prep', price: '₹20,000', icon: 'bi-heart-pulse', batchKey: '12th',
      desc: 'Class 12 students balancing board exams and NEET simultaneously.',
      perks: ['Board + NEET dual track', 'Revision crash courses', 'Doubt clearing sessions'],
      popular: false
    },
    {
      title: 'Dropper Batch', price: '₹20,000', icon: 'bi-bullseye', batchKey: 'dropper',
      desc: 'Intensive preparation for dropper students targeting top medical colleges.',
      perks: ['Focused high-yield revision', 'Full syllabus coverage', 'Exam strategy sessions'],
      popular: false
    },
    {
      title: 'Test Series', price: '₹1,500', icon: 'bi-file-earmark-text', batchKey: 'test',
      desc: 'Rigorous mock tests to pinpoint your strengths and weaknesses.',
      perks: ['All India Ranking', 'Detailed analysis report', '50+ mock tests'],
      popular: false
    },
  ];
}
