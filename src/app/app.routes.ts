import { Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { AppareilDashboardComponent } from './appareil-dashboard/appareil-dashboard.component';
import { AuthentifComponent } from './authentif/authentif.component';

export const routes: Routes = [
    { path: 'home', component: WelcomeComponent },
    { path: 'appareils', component: AppareilDashboardComponent },
    { path: 'login', component: AuthentifComponent },
    // Hadhi ma3naha ki t7ott lien faregh, hezzou direct l home
    { path: '', redirectTo: 'home', pathMatch: 'full' }
];