import { Component } from '@angular/core';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabs,
  IonTabBar,
  IonTabButton
} from '@ionic/angular/standalone';

// 👇 ADD THIS
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    IonApp,
    IonRouterOutlet,
    IonIcon,
    IonLabel,

    // ✅ ADD THESE
    IonTabs,
    IonTabBar,
    IonTabButton,
    RouterLink
  ],
})
export class AppComponent {
  constructor() { }
}