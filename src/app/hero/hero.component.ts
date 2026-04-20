import {
  Component, ElementRef, ViewChild,
  AfterViewInit, HostListener, OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
import { EnrollModalComponent } from '../enroll-modal/enroll-modal.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, EnrollModalComponent],
  template: `
    <section id="home" class="hero-section">
      <div class="container-xl hero-container">

        <!-- Left: Text -->
        <div class="hero-text">
          <div class="batch-row">
            <button type="button" class="batch-pill" *ngFor="let b of batches"
              [class.active]="selectedBatch === b.value"
              (click)="selectedBatch = b.value">
              <i [class]="'bi ' + b.icon"></i> {{ b.label }}
            </button>
          </div>
          <h1>Crack NEET with<br><span class="text-gradient">MedX Institute</span></h1>
          <div class="hero-tagline">Empowering Future Doctors</div>
          <p class="hero-desc">
            Expert faculty, proven methodology, and a success-first approach —
            everything you need to secure your seat in top medical colleges across India.
          </p>
          <div class="d-flex gap-3 flex-wrap">
            <a href="#courses" class="btn-primary-pill">View Fee Structure</a>
            <button class="btn-outline-pill" (click)="openModal(selectedBatch)">Explore Batches</button>
          </div>
        </div>

        <!-- Right: 3D Globe -->
        <div class="hero-globe">
          <div class="globe-glow"></div>
          <div class="canvas-container" #canvasContainer></div>
        </div>

      </div>
    </section>

    <!-- Enroll Modal -->
    <app-enroll-modal
      *ngIf="showModal"
      [selectedBatch]="selectedBatch"
      (close)="closeModal()">
    </app-enroll-modal>
  `,
  styles: [`
    .hero-section {
      min-height: 100vh;
      display: flex; align-items: center;
      padding-top: 80px;
      background:
        radial-gradient(ellipse at 70% 50%, rgba(6,182,212,0.07) 0%, transparent 60%),
        radial-gradient(ellipse at 20% 80%, rgba(59,130,246,0.07) 0%, transparent 55%),
        #0b1121;
    }
    .hero-container {
      display: flex; align-items: center; gap: 40px; width: 100%;
    }
    .hero-text { flex: 1; min-width: 0; }
    .batch-row { display: flex; gap: 10px; margin-bottom: 20px; }
    .batch-pill {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      color: #94a3b8; padding: 6px 14px; border-radius: 20px; font-size: 0.85rem;
      cursor: pointer; transition: 0.3s;
    }
    .batch-pill.active { background: #06b6d4; color: #fff; border-color: #06b6d4; }
    h1 {
      font-family: 'Outfit', sans-serif;
      font-size: clamp(2rem, 4vw, 3.4rem); font-weight: 800; line-height: 1.15; margin-bottom: 20px;
    }
    .text-gradient {
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .hero-desc { font-size: 1rem; color: #94a3b8; line-height: 1.7; max-width: 500px; margin-bottom: 30px; }
    .btn-primary-pill {
      display: inline-block;
      background: linear-gradient(135deg, #06b6d4, #3b82f6);
      color: #fff !important; text-decoration: none;
      padding: 13px 28px; border-radius: 50px; font-size: 0.95rem; font-weight: 700;
      box-shadow: 0 6px 20px rgba(6,182,212,0.35);
      transition: transform 0.25s, box-shadow 0.25s;
    }
    .btn-primary-pill:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(6,182,212,0.5); }
    .btn-outline-pill {
      display: inline-block; background: transparent;
      color: #06b6d4 !important; text-decoration: none;
      padding: 12px 28px; border-radius: 50px; font-size: 0.95rem; font-weight: 600;
      border: 1.5px solid #06b6d4; transition: background 0.25s, transform 0.25s;
    }
    .btn-outline-pill:hover { background: rgba(6,182,212,0.08); transform: translateY(-2px); }
    .hero-globe {
      flex: 1; position: relative; height: 460px;
      min-width: 300px; display: flex; align-items: center; justify-content: center;
    }
    .cta-section {
      padding: 80px 0;
      background: linear-gradient(135deg, rgba(6,182,212,0.07) 0%, rgba(59,130,246,0.07) 100%);
      border-top: 1px solid rgba(6,182,212,0.1);
      border-bottom: 1px solid rgba(59,130,246,0.1);
    }
    .globe-glow {
      position: absolute; width: 350px; height: 350px; border-radius: 50%;
      background: radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(59,130,246,0.12) 50%, transparent 70%);
      filter: blur(40px); z-index: 0;
      animation: glowPulse 4s ease-in-out infinite;
    }
    @keyframes glowPulse {
      0%,100% { transform: scale(1); opacity: 0.7; }
      50% { transform: scale(1.15); opacity: 1; }
    }
    .canvas-container { width: 100%; height: 100%; position: relative; z-index: 1; }
    @media (max-width: 768px) {
      .hero-container { flex-direction: column; text-align: center; }
      .hero-text { order: 2; }
      .hero-globe { order: 1; height: 280px; min-width: unset; }
      .hero-desc { max-width: 100%; }
      h1 { font-size: 1.9rem; }
      .d-flex { justify-content: center !important; }
    }
  `]
})
export class HeroComponent implements AfterViewInit, OnDestroy {

  showModal = false;
  selectedBatch = '11th';
  batches = [
    { label: '11th Grade', value: '11th', icon: 'bi-book' },
    { label: '12th Grade', value: '12th', icon: 'bi-mortarboard' },
    { label: 'Dropper', value: 'dropper', icon: 'bi-rocket' }
  ];

  openModal(batch: string) {
    this.selectedBatch = batch;
    this.showModal = true;
  }
  closeModal() { this.showModal = false; }

  @ViewChild('canvasContainer', { static: true })
  canvasContainer!: ElementRef<HTMLDivElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private globe!: THREE.Group;
  private animId!: number;
  private clock = new THREE.Clock();
  private keyLight!: THREE.PointLight;
  private accentLight!: THREE.PointLight;

  ngAfterViewInit() {
    this.build();
    this.loop();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animId);
    this.renderer?.dispose();
  }

  @HostListener('window:resize')
  onResize() {
    const el = this.canvasContainer.nativeElement;
    this.camera.aspect = el.clientWidth / el.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(el.clientWidth, el.clientHeight);
  }



  private build() {
    const el = this.canvasContainer.nativeElement;
    this.scene = new THREE.Scene();

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(el.clientWidth, el.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(this.renderer.domElement);

    // Camera
    this.camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100);
    this.camera.position.set(0, 0, 9);

    // === LIGHTS — color-cycling ===
    this.keyLight = new THREE.PointLight(0x06b6d4, 5, 50);
    this.keyLight.position.set(6, 4, 6);
    this.scene.add(this.keyLight);

    this.accentLight = new THREE.PointLight(0xa855f7, 3, 50);
    this.accentLight.position.set(-6, -4, -6);
    this.scene.add(this.accentLight);

    const rim = new THREE.PointLight(0x3b82f6, 2, 50);
    rim.position.set(0, 6, -4);
    this.scene.add(rim);

    this.scene.add(new THREE.AmbientLight(0x1e293b, 2));

    // === GLOBE GROUP ===
    this.globe = new THREE.Group();
    this.scene.add(this.globe);

    // 1. Inner glowing solid sphere
    const innerMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.2, 64, 64),
      new THREE.MeshPhongMaterial({
        color: 0x0c4a6e,
        emissive: 0x0e7490,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.9,
        shininess: 120,
      })
    );
    this.globe.add(innerMesh);

    // 2. Primary cyan wireframe shell
    this.globe.add(new THREE.Mesh(
      new THREE.SphereGeometry(2.55, 32, 18),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.3 })
    ));

    // 3. Secondary blue wireframe shell (rotated differently)
    const wire2 = new THREE.Mesh(
      new THREE.SphereGeometry(2.65, 18, 32),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.18 })
    );
    wire2.rotation.y = Math.PI / 4;
    this.globe.add(wire2);

    // 4. DNA-style double helix orbiting the globe
    this.addDNAHelix();

    // 5. Horizontal equator ring
    this.globe.add(new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.025, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.55 })
    ));

    // 6. Tilted orbit ring
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.018, 8, 100),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.4 })
    );
    ring2.rotation.x = Math.PI / 3;
    ring2.rotation.z = Math.PI / 5;
    this.globe.add(ring2);

    // 7. Shimmer particle cloud
    const count = 800;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 3.6 + Math.random() * 1.8;
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.globe.add(new THREE.Points(pg, new THREE.PointsMaterial({
      color: 0x7dd3fc, size: 0.048, transparent: true, opacity: 0.75,
      blending: THREE.AdditiveBlending, depthWrite: false
    })));
  }

  private addDNAHelix() {
    // Two intertwined helices orbiting around the globe
    const helixGroup = new THREE.Group();
    const turns = 3;
    const points1: THREE.Vector3[] = [];
    const points2: THREE.Vector3[] = [];

    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * turns * Math.PI * 2;
      const r = 3.6;
      const y = ((i / 200) - 0.5) * 6;
      points1.push(new THREE.Vector3(r * Math.cos(t), y, r * Math.sin(t)));
      points2.push(new THREE.Vector3(r * Math.cos(t + Math.PI), y, r * Math.sin(t + Math.PI)));
    }

    const curve1 = new THREE.CatmullRomCurve3(points1);
    const curve2 = new THREE.CatmullRomCurve3(points2);

    const helixMat1 = new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.6 });
    const helixMat2 = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.6 });

    helixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve1, 200, 0.025, 5, false), helixMat1));
    helixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve2, 200, 0.025, 5, false), helixMat2));

    // Connecting rungs between the two strands
    for (let i = 0; i <= 200; i += 12) {
      const t = (i / 200) * turns * Math.PI * 2;
      const r = 3.6;
      const y = ((i / 200) - 0.5) * 6;

      const startP = new THREE.Vector3(r * Math.cos(t), y, r * Math.sin(t));
      const endP   = new THREE.Vector3(r * Math.cos(t + Math.PI), y, r * Math.sin(t + Math.PI));
      const mid    = startP.clone().lerp(endP, 0.5);
      const rungLen = startP.distanceTo(endP);

      const rung = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, rungLen, 4),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 })
      );
      rung.position.copy(mid);
      rung.lookAt(endP);
      rung.rotateX(Math.PI / 2);
      helixGroup.add(rung);
    }

    this.globe.add(helixGroup);
  }

  private loop = () => {
    this.animId = requestAnimationFrame(this.loop);
    const t = this.clock.getElapsedTime();

    // Smooth 360 rotation (static, no mouse tilt)
    if (this.globe) {
      this.globe.rotation.y = t * 0.28;
      this.globe.rotation.x = 0; // fixed tilt
    }

    // Color-cycle the key light: cyan → blue → purple → back
    const hue = (t * 25) % 360;
    const col = new THREE.Color(`hsl(${hue}, 90%, 55%)`);
    this.keyLight?.color.set(col);

    this.renderer.render(this.scene, this.camera);
  };
}
