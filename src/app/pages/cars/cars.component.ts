import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import { Car } from '../../models/cars';
import { CatalogComponent } from '../../components/catalog/catalog.component';
import { SampleDataService } from '../../services/sample-data.service';
import { sortBy } from 'lodash';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule, IonicModule, CatalogComponent],
  templateUrl: './cars.component.html',
  // styleUrls: ['./cars.component.scss']
})
export class CarsComponent {
  private dataService = inject(SampleDataService);
  cars$ = new BehaviorSubject<Car[]>([]);

  ngOnInit() {
    this.dataService.$sampleCars.subscribe((s: Car[]) => {
      this.cars$.next(this.sortCars(s));
    });
  }

  sortCars(list: Car[]) {
    return sortBy(list, ['year', 'make'], ['asc', 'asc']);
  }
}
