import { Routes } from '@angular/router';
import { ContactsComponent } from './pages/contacts/contacts.component';
import { CarsComponent } from './pages/cars/cars.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'contacts', pathMatch: 'full' },
  { path: 'home', component: CarsComponent },
  { path: 'cars', component: CarsComponent },
  { path: 'contacts', component: ContactsComponent },
];
