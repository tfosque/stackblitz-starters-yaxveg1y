import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { CarService } from '../../services/car.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-similar-vehicle-tab',
  standalone: true,
  imports: [ CommonModule, FormsModule,
  IonicModule
],
  templateUrl: './similar-vehicle-tab.component.html',
})
export class SimilarVehicleTabComponent {
  carService = inject(CarService);

  carFilter = 'all';
  demoCars = this.carService.demoCars.getValue();

  get filteredCars() {
    switch (this.carFilter) {
      case 'new':
        return this.demoCars.filter((car: any) => car.type === 'new');
      case 'used':
        return this.demoCars.filter((car: any) => car.type === 'used');
      case 'stock':
        return this.demoCars.filter((car: any) => car.inStock);
      default:
        return this.demoCars;
    }
  }
}