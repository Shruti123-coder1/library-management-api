import { Test, TestingModule } from '@nestjs/testing';
import { BooksService } from './books.service';

describe('BooksService', () => {
  let service: BooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BooksService],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all books', () => {
    expect(service.getAllBooks()).toHaveLength(2);
  });

  it('should return a book by id', () => {
    expect(service.getBookById(1).title).toBe('The Alchemist');
  });

  it('should add a new book', () => {
    const book = {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      publishedYear: 2008,
      available: true,
    };

    const result = service.addBook(book);

    expect(result.book.title).toBe('Clean Code');
  });

  it('should update a book', () => {
    const result = service.updateBook(1, {
      title: 'The Alchemist Updated',
    });

    expect(result.book.title).toBe('The Alchemist Updated');
  });

  it('should delete a book', () => {
    const result = service.deleteBook(2);

    expect(result.book.id).toBe(2);
  });
});