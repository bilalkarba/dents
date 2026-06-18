import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutDoctorComponent } from './components/about-doctor/about-doctor.component';
import { ServicesComponent } from './components/services/services.component';
import { WhyChooseUsComponent } from './components/why-choose-us/why-choose-us.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { AppointmentComponent } from './components/appointment/appointment.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutDoctorComponent,
    ServicesComponent,
    WhyChooseUsComponent,
    TestimonialsComponent,
    GalleryComponent,
    AppointmentComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <app-header></app-header>
    <app-hero></app-hero>
    <app-about-doctor></app-about-doctor>
    <app-services></app-services>
    <app-why-choose-us></app-why-choose-us>
    <app-testimonials></app-testimonials>
    <app-gallery></app-gallery>
    <app-appointment></app-appointment>
    <app-contact></app-contact>
    <app-footer></app-footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AppComponent {}
