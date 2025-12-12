import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "client-management-system-589a2", appId: "1:754415938656:web:ff17df3ee008bbc7d32705", storageBucket: "client-management-system-589a2.firebasestorage.app", apiKey: "AIzaSyAfdZm2goN5m6aAM6yTg9DROrWiY0796VE", authDomain: "client-management-system-589a2.firebaseapp.com", messagingSenderId: "754415938656"})), provideFirestore(() => getFirestore())
  ]
};
