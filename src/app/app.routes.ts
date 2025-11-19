import { Routes, RouterModule } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Users } from './pages/users/users';
import { Settings } from './pages/settings/settings'; 

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'dashboard', component: Dashboard },
    { path: 'users', component: Users},
    { path: 'settings', component: Settings},

    { path: '**', redirectTo: '' }
];


export class AppRoutingModule { }
