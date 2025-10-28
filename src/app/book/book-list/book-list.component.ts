import { Component, OnInit } from '@angular/core';

import { Book } from '../book';
import { BookDetail } from '../book-detail/book-detail';
import { BookService } from '../book.service';


@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit {

  books: Array<BookDetail> =[];
  constructor(private bookService: BookService) { }

  selectedBook!: BookDetail;
  selected = false;

 

  getBooks(): void{
    this.bookService.getBooks().subscribe((books)=>{
      this.books = books;
    })
  }

  onSelect(book: BookDetail): void {
    this.selectedBook = book;
    this.selected = true;
    // Log para ayudar a depurar que la selección se dispara
    console.log('Book selected:', book);
  }

  ngOnInit(): void {
    this.getBooks();
  }

}
