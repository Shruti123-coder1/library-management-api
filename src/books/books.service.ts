import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
  private books: CreateBookDto[] = [
    {
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      category: 'Fiction',
      price: 399,
      quantity: 10,
      publishedYear: 1988,
    },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Programming',
      price: 599,
      quantity: 5,
      publishedYear: 2008,
    },
  ];

  getAllBooks() {
    return this.books;
  }

  getBookById(id: number) {
    const book = this.books[id - 1];

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return book;
  }

  searchBooks(category: string) {
    return this.books.filter(
      (book) =>
        book.category.toLowerCase() === category.toLowerCase(),
    );
  }

  addBook(createBookDto: CreateBookDto) {
    this.books.push(createBookDto);

    return {
      message: 'Book added successfully',
      data: createBookDto,
    };
  }

  updateBook(id: number, createBookDto: CreateBookDto) {
    if (!this.books[id - 1]) {
      throw new NotFoundException('Book not found');
    }

    this.books[id - 1] = createBookDto;

    return {
      message: 'Book updated successfully',
      data: this.books[id - 1],
    };
  }

  deleteBook(id: number) {
    if (!this.books[id - 1]) {
      throw new NotFoundException('Book not found');
    }

    const deletedBook = this.books.splice(id - 1, 1);

    return {
      message: 'Book deleted successfully',
      data: deletedBook[0],
    };
  }
}