import { Component } from '@angular/core';

@Component({
  selector: 'app-trust-strip',
  standalone: true,
  template: `
    <div class="trust-strip">
      <div class="container-xl">
        <div class="row g-0 text-center">
          <div class="col-4">
            <div class="trust-num">10,000+</div>
            <div class="trust-label">Students Selected</div>
          </div>
          <div class="col-4">
            <div class="trust-num">50+</div>
            <div class="trust-label">Top AIRs in 2025</div>
          </div>
          <div class="col-4">
            <div class="trust-num">100%</div>
            <div class="trust-label">Result Focused</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .trust-strip {
      background: rgba(15, 23, 42, 0.95);
      border-top: 1px solid rgba(6,182,212,0.15);
      border-bottom: 1px solid rgba(6,182,212,0.1);
      padding: 24px 0;
    }
    .trust-num {
      font-family: 'Outfit', sans-serif;
      font-size: 1.8rem;
      font-weight: 800;
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .trust-label {
      font-size: 0.82rem;
      color: #64748b;
      margin-top: 2px;
    }
  `]
})
export class TrustStripComponent {}
