import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'carSearch',
  standalone: true
})
export class CarSearchPipe implements PipeTransform {
  transform(
    cars: any[] | null | undefined,
    term: string | null | undefined,
    limit = 5
  ): any[] {
    if (!cars || !term) {
      return cars ?? [];
    }

    const search = term.toLowerCase();

    return cars
      .filter(car => {
        const text = `${car.year} ${car.make} ${car.model} ${car.trim}`.toLowerCase();
        return text.includes(search);
      })
      .slice(0, limit);
  }
}
