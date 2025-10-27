import { Component, OnInit } from '@angular/core';

import { Book } from '../book';
import { BookService } from '../book.service';


@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit {

  books: Array<Book> =[];
  constructor(private bookService: BookService) { }

  selectedBook!:Book;
  selected = false;

 

  getBooks(): void{
    this.bookService.getBooks().subscribe((books)=>{
      this.books = books;
    })
  }

   onSelect(book: Book): void {
    this.selectedBook = book;
    this.selected = true;
    // Log para ayudar a depurar que la selección se dispara
    console.log('Book selected:', book);
  }

  ngOnInit(): void {
    this.getBooks();
  }

}
