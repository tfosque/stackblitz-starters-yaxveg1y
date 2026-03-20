import { Component, Input, OnInit } from '@angular/core';
import {
  IonicModule,
  InfiniteScrollCustomEvent
} from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { Car } from '../../models/cars';
import { BehaviorSubject } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [FormsModule, IonicModule, CommonModule, SearchBarComponent],
  templateUrl: './catalog.component.html',
})
export class CatalogComponent implements OnInit {
  @Input() cars = new BehaviorSubject<Car[]>([]);

  allCars: Car[] = [];
  filteredCars = new BehaviorSubject<Car[]>([]);
  visibleCars: Car[] = [];

  pageSize = 9;
  currentIndex = 0;
  allLoaded = false;

  ngOnInit() {
    this.cars.subscribe((fullList) => {
      console.log({ fullList });
      this.allCars = [...fullList];
      this.filteredCars.next([...this.allCars]);
      this.resetVisibleCars();
    });
  }

  onSearch(searchTerm: string) {
    if (!searchTerm) {
      this.filteredCars.next([...this.allCars]);
      this.resetVisibleCars();
      return;
    }

    const filtered = this.allCars.filter(
      (car) =>
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase())
    );

    this.filteredCars.next(filtered);
    this.resetVisibleCars();
  }

  resetVisibleCars() {
    const currentFiltered = this.filteredCars.getValue();
    this.visibleCars = currentFiltered.slice(0, this.pageSize);
    this.currentIndex = this.visibleCars.length;
    this.allLoaded = this.currentIndex >= currentFiltered.length;
  }

  loadMore(event: Event) {
    const infiniteEvent = event as InfiniteScrollCustomEvent;
    const currentFiltered = this.filteredCars.getValue();

    setTimeout(() => {
      const nextCars = currentFiltered.slice(
        this.currentIndex,
        this.currentIndex + this.pageSize
      );

      this.visibleCars = [...this.visibleCars, ...nextCars];
      this.currentIndex += nextCars.length;
      this.allLoaded = this.currentIndex >= currentFiltered.length;

      infiniteEvent.target.complete();
    }, 500);
  }
}