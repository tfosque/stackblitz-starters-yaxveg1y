import { CommonModule } from '@angular/common';
import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-count',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './count.component.html',
})
export class CountComponent {
  count = signal(0);

 /*  constructor() {
    effect(() => {
      console.log('count changed:', this.count());
    });
  } */

  getCount() {
    console.log({ getCount: this.count() });
  }

  addCount(val: number) {
    this.count.update((c) => c + val);
    console.log({ val, newVal: this.count() });
  }
}
