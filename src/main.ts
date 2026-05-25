import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // Mudamos de { App } para { AppComponent }
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig) // Aqui também deve ser AppComponent
  .catch((err) => console.error(err));