import { Component } from '@angular/core';
import { NavbarComponent }    from './navbar/navbar.component';
import { HeroComponent }      from './hero/hero.component';
import { TrustStripComponent } from './trust-strip/trust-strip.component';
import { FeaturesComponent }  from './features/features.component';
import { PricingComponent }   from './pricing/pricing.component';
import { SubjectsComponent }  from './subjects/subjects.component';
import { CtaFooterComponent } from './cta-footer/cta-footer.component';
import { ChatComponent }      from './chat.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    TrustStripComponent,
    FeaturesComponent,
    PricingComponent,
    SubjectsComponent,
    CtaFooterComponent,
    ChatComponent
  ],
  template: `
    <div class="medx-root">
      <app-navbar></app-navbar>
      <app-hero></app-hero>
      <app-trust-strip></app-trust-strip>
      <app-features></app-features>
      <app-pricing></app-pricing>
      <app-subjects></app-subjects>
      <app-cta-footer></app-cta-footer>
      <app-chat></app-chat>
    </div>
  `,
  styles: [`
    .medx-root {
      background: #0b1121;
      min-height: 100vh;
      color: #f1f5f9;
    }
  `]
})
export class AppComponent {
  title = 'MedX Institute';
}
