import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-enroll-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
    <!-- Backdrop -->
    <div class="modal-backdrop" (click)="close.emit()"></div>

    <!-- Modal -->
    <div class="enroll-modal" role="dialog" aria-modal="true">

      <!-- Compact Header -->
      <div class="modal-hdr">
        <div class="modal-hdr-left">
          <div class="modal-ico"><i class="bi bi-hospital-fill"></i></div>
          <div>
            <h3>Enroll at MedX</h3>
            <p>We'll reach out within 24 hours.</p>
          </div>
        </div>
        <button class="modal-close" (click)="close.emit()"><i class="bi bi-x-lg"></i></button>
      </div>

      <!-- Success State -->
      <div class="success-state" *ngIf="submitted">
        <i class="bi bi-check-circle-fill success-icon"></i>
        <h4>Application Received!</h4>
        <p>Thank you <strong>{{ form.name }}</strong>, we'll contact you at <strong>{{ form.email }}</strong>.</p>
        <button class="btn-submit" (click)="close.emit()">Close</button>
      </div>

      <!-- Form -->
      <form class="enroll-form" *ngIf="!submitted" (ngSubmit)="submit()" #ngForm="ngForm">

        <!-- Batch pills (horizontal row) -->
        <div class="batch-row">
          <button type="button" class="batch-pill" *ngFor="let b of batches"
            [class.active]="form.batch === b.value"
            (click)="form.batch = b.value">
            <i [class]="'bi ' + b.icon"></i> {{ b.label }}
          </button>
        </div>

        <!-- Name + Phone side by side -->
        <div class="row-2">
          <div class="form-group">
            <label>Name</label>
            <input type="text" [(ngModel)]="form.name" name="name"
              placeholder="Full name" required #nameField="ngModel"
              [class.is-invalid]="nameField.invalid && nameField.touched">
          </div>
          <div class="form-group">
            <label>Phone</label>
            <input type="tel" [(ngModel)]="form.phone" name="phone"
              placeholder="+91 9876543210" required #phoneField="ngModel"
              pattern="[0-9+\\-\\s]{8,15}"
              [class.is-invalid]="phoneField.invalid && phoneField.touched">
          </div>
        </div>

        <!-- Email full width -->
        <div class="form-group">
          <label>Email</label>
          <input type="email" [(ngModel)]="form.email" name="email"
            placeholder="youremail@example.com" required email #emailField="ngModel"
            [class.is-invalid]="emailField.invalid && emailField.touched">
        </div>

        <!-- Server error -->
        <div class="server-error" *ngIf="serverError">
          <i class="bi bi-exclamation-triangle-fill me-1"></i> {{ serverError }}
        </div>

        <button type="submit" class="btn-submit" [disabled]="ngForm.invalid || sending">
          <span *ngIf="!sending"><i class="bi bi-send-fill me-1"></i> Submit Application</span>
          <span *ngIf="sending"><i class="bi bi-hourglass-split me-1"></i> Sending...</span>
        </button>

        <p class="privacy-note"><i class="bi bi-shield-check me-1"></i> 100% private. Never shared.</p>
      </form>
    </div>
  `,
  styles: [`
    @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
    @keyframes slideUp { from{opacity:0;transform:translate(-50%,-46%)} to{opacity:1;transform:translate(-50%,-50%)} }
    @keyframes pop     { from{transform:scale(0)} to{transform:scale(1)} }

    .modal-backdrop {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.72);
      backdrop-filter: blur(5px);
      z-index: 9000;
      animation: fadeIn 0.2s ease;
    }

    /* ── Compact modal ── */
    .enroll-modal {
      position: fixed;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 94%; max-width: 480px;
      background: #0f172a;
      border: 1px solid rgba(6,182,212,0.28);
      border-radius: 18px;
      padding: 20px 22px 18px;
      z-index: 9001;
      box-shadow: 0 24px 70px rgba(0,0,0,0.55), 0 0 50px rgba(6,182,212,0.08);
      animation: slideUp 0.28s cubic-bezier(0.34,1.56,0.64,1);
    }

    /* ── Header row ── */
    .modal-hdr {
      display: flex; align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .modal-hdr-left { display: flex; align-items: center; gap: 10px; }
    .modal-ico {
      width: 36px; height: 36px; flex-shrink: 0;
      background: rgba(6,182,212,0.15);
      border: 1px solid rgba(6,182,212,0.3);
      border-radius: 10px; font-size: 1rem; color: #06b6d4;
      display: flex; align-items: center; justify-content: center;
    }
    .modal-hdr h3 {
      font-family: 'Outfit', sans-serif; font-size: 1.05rem;
      font-weight: 800; color: #f1f5f9; margin: 0;
    }
    .modal-hdr p { font-size: 0.76rem; color: #64748b; margin: 0; }

    .modal-close {
      background: rgba(255,255,255,0.06); border: none;
      color: #94a3b8; font-size: 0.9rem;
      width: 30px; height: 30px; border-radius: 50%;
      cursor: pointer; transition: background 0.2s, color 0.2s;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .modal-close:hover { background: rgba(239,68,68,0.15); color: #f87171; }

    /* ── Form ── */
    .enroll-form { display: flex; flex-direction: column; gap: 10px; }

    .form-group { display: flex; flex-direction: column; gap: 4px; }
    .form-group label { font-size: 0.75rem; font-weight: 600; color: #64748b; }
    .form-group input {
      background: rgba(30,41,59,0.9);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 8px; padding: 9px 12px;
      color: #f1f5f9; font-size: 0.88rem;
      outline: none; transition: border-color 0.2s, box-shadow 0.2s;
      width: 100%;
    }
    .form-group input:focus {
      border-color: #06b6d4;
      box-shadow: 0 0 0 2px rgba(6,182,212,0.15);
    }
    .form-group input.is-invalid { border-color: #f87171; }
    .form-group input::placeholder { color: #334155; }

    /* Name + Phone side by side */
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

    /* Batch pills — horizontal scrollable row */
    .batch-row {
      display: flex; gap: 6px; flex-wrap: nowrap; overflow-x: auto;
      padding-bottom: 2px;
    }
    .batch-row::-webkit-scrollbar { height: 3px; }
    .batch-row::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 4px; }
    .batch-pill {
      display: flex; align-items: center; gap: 5px;
      white-space: nowrap; flex-shrink: 0;
      background: rgba(30,41,59,0.85);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 50px; padding: 6px 12px;
      font-size: 0.78rem; font-weight: 600; color: #94a3b8;
      cursor: pointer; transition: all 0.2s;
    }
    .batch-pill i { font-size: 0.9rem; color: #06b6d4; }
    .batch-pill.active {
      border-color: #06b6d4;
      background: rgba(6,182,212,0.12);
      color: #06b6d4;
    }

    /* Submit */
    .btn-submit {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      color: #fff; border: none;
      padding: 11px; border-radius: 10px;
      font-size: 0.92rem; font-weight: 700;
      cursor: pointer; transition: opacity 0.2s, transform 0.2s;
      box-shadow: 0 4px 16px rgba(6,182,212,0.28);
      width: 100%;
    }
    .btn-submit:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
    .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

    .privacy-note { font-size: 0.72rem; color: #475569; text-align: center; margin: 2px 0 0; }
    .server-error {
      background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3);
      border-radius: 8px; padding: 10px; font-size: 0.82rem; color: #f87171;
    }

    /* Success */
    .success-state { text-align: center; padding: 16px 0; }
    .success-icon { font-size: 2.8rem; color: #4ade80; display: block; margin-bottom: 12px; animation: pop 0.4s ease; }
    .success-state h4 { font-family: 'Outfit', sans-serif; font-size: 1.2rem; font-weight: 800; color: #f1f5f9; margin-bottom: 8px; }
    .success-state p { color: #94a3b8; font-size: 0.86rem; margin-bottom: 18px; }
  `]
})
export class EnrollModalComponent implements OnInit {
  @Input() selectedBatch = '11th';
  @Output() close = new EventEmitter<void>();

  submitted = false;
  sending = false;
  serverError = '';

  form = {
    name: '',
    email: '',
    phone: '',
    batch: '11th',
    message: ''
  };

  batches = [
    { value: '11th',    label: '11th + NEET',   price: '₹20,000/yr', icon: 'bi-virus2' },
    { value: '12th',    label: '12th + NEET',   price: '₹20,000/yr', icon: 'bi-heart-pulse' },
    { value: 'dropper', label: 'Dropper Batch',  price: '₹20,000/yr', icon: 'bi-bullseye' },
    { value: 'test',    label: 'Test Series',    price: '₹1,500/yr',  icon: 'bi-file-earmark-text' },
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.form.batch = this.selectedBatch;
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy() {
    document.body.style.overflow = '';
  }

  submit() {
    this.sending = true;
    this.serverError = '';

    this.http.post('http://localhost:3001/api/enroll', this.form).subscribe({
      next: () => {
        this.sending = false;
        this.submitted = true;
      },
      error: (err) => {
        this.sending = false;
        this.serverError = err?.error?.message || 'Failed to send. Please try again or call us directly.';
      }
    });
  }
}
