import { Component, EventEmitter, Output, OnInit } from "@angular/core";
import { IonicModule } from "@ionic/angular";
import { FormsModule } from "@angular/forms";
import { debounceTime, distinctUntilChanged, Subject } from "rxjs";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.scss']
})
export class SearchBarComponent implements OnInit {
  @Output() searchStr = new EventEmitter<string>();

  private searchSubject = new Subject<string>();
  str = "";

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(term => {
      this.searchStr.emit(term);
    });
  }

  sendSearchStr() {
    this.searchSubject.next(this.str);
  }
}