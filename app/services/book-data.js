import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';

export default class BookDataService extends Service {
  @tracked books = [
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isRead: false },
    { title: '1984', author: 'George Orwell', isRead: true },
    { title: 'To Kill a Mockingbird', author: 'Harper Lee', isRead: true }
  ];

  get allBooks() {
    return this.books;
  }

  get readBooks() {
    return this.books.filter(book => book.isRead);
  }

  get unreadBooks() {
    return this.books.filter(book => !book.isRead);
  }

  get totalCount() {
    return this.books.length;
  }

  get readCount() {
    return this.readBooks.length;
  }

  get unreadCount() {
    return this.unreadBooks.length;
  }

  addBook(title, author) {
    this.books = [...this.books, { title, author, isRead: false }];
  }

  toggleRead(bookToToggle) {
    this.books = this.books.map(book => {
      if (book === bookToToggle) {
        return { ...book, isRead: !book.isRead };
      }
      return book;
    });
  }
}
