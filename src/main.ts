import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { provideIonicAngular } from '@ionic/angular/standalone';

// 👇 ADD THESE IMPORTS
import { addIcons } from 'ionicons';
import { homeOutline, addCircleOutline, listOutline } from 'ionicons/icons';

// 👇 REGISTER ICONS HERE (before bootstrap)
addIcons({
  homeOutline,
  addCircleOutline,
  listOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    provideIonicAngular(),
    provideRouter(routes),
  ],
});