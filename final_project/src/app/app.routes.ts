import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PetFormComponent } from './pages/pet-form/pet-form.component';
import { PetDetailsComponent } from './pages/pet-details/pet-details.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'pets/new', component: PetFormComponent },
  { path: 'pets/:id/edit', component: PetFormComponent },
  { path: 'pets/:id', component: PetDetailsComponent },
  { path: '**', redirectTo: '' }
];
