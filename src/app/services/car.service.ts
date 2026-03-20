import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Car } from '../models/cars';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private http = inject(HttpClient);
  API_URL = 'https://nest-backend-260035223647.us-central1.run.app';

  // SAMPLE DATA - static array for demo
  demoCars = new BehaviorSubject<Car[]>([
    {
      "id": 1,
      "make": "Toyota",
      "model": "Camry",
      "year": 2021,
      "trim": "SE",
      "price": 25500,
      "mileage": 32000,
      "color": "White"
    },
    {
      "id": 2,
      "make": "Honda",
      "model": "Civic",
      "year": 2020,
      "trim": "EX",
      "price": 23000,
      "mileage": 28000,
      "color": "Blue"
    },
    {
      "id": 3,
      "make": "Ford",
      "model": "F-150",
      "year": 2019,
      "trim": "XLT",
      "price": 34500,
      "mileage": 45000,
      "color": "Black"
    },
    {
      "id": 4,
      "make": "Tesla",
      "model": "Model 3",
      "year": 2022,
      "trim": "Long Range",
      "price": 48000,
      "mileage": 12000,
      "color": "Red"
    },
    {
      "id": 5,
      "make": "Chevrolet",
      "model": "Tahoe",
      "year": 2018,
      "trim": "LT",
      "price": 36500,
      "mileage": 60000,
      "color": "Silver"
    }
  ])

  filteredCars = new BehaviorSubject<Car[]>(this.demoCars.getValue());

  fetchCars(
    args: { tenantId?: string; limit?: number } = {}
  ): Observable<HttpResponse<Car[]>> {
    const tenantId = args.tenantId ?? 'archer_vw';
    const limit = args.limit ?? 200;

    const params = new HttpParams()
      .set('tenantId', tenantId)
      .set('limit', limit.toString());

    return this.http.get<Car[]>(`${this.API_URL}/vehicle-inventory`, {
      params,
      observe: 'response',
    });
  }
}

/* // Tree-shakeable, singleton service */
/* 
'https://*.webcontainer.io',    // ← ADD THIS
    'https://stackblitz.io',   
*/
