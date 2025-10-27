import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // El spec espera que la propiedad `title` sea 'book-list'
  title = 'book-list';
}
