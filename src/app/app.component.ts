import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular'; // <-- import Ionic components here

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
