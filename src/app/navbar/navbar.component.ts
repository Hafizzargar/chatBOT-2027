import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="medx-nav">
      <div class="container-xl d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-2">
          <div class="nav-diamond"></div>
          <span class="nav-brand">MedX<span class="brand-gradient"> Institute</span></span>
        </div>
        <div class="nav-links d-none d-md-flex gap-4">
          <a href="#home">Home</a>
          <a href="#features">About</a>
          <a href="#courses">Courses</a>
          <a href="#subjects">Subjects</a>
        </div>
        <a href="#courses" class="btn-pill-sm">Enroll Now</a>
      </div>
    </nav>
  `,
  styles: [`
    .medx-nav {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 1000;
      padding: 14px 0;
      background: rgba(11, 17, 33, 0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(6, 182, 212, 0.15);
    }
    .nav-diamond {
      width: 24px; height: 24px;
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      border-radius: 6px;
      transform: rotate(45deg);
      box-shadow: 0 0 14px rgba(6,182,212,0.5);
    }
    .nav-brand {
      font-family: 'Outfit', sans-serif;
      font-size: 1.3rem;
      font-weight: 800;
      color: #f1f5f9;
    }
    .brand-gradient {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .nav-links a {
      color: #94a3b8;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.25s;
    }
    .nav-links a:hover { color: #06b6d4; }
    .btn-pill-sm {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      color: #fff !important;
      text-decoration: none;
      padding: 8px 20px;
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 600;
      transition: opacity 0.2s, transform 0.2s;
    }
    .btn-pill-sm:hover { opacity: 0.88; transform: translateY(-1px); }
  `]
})
export class NavbarComponent {}
