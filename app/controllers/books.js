import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class BooksController extends Controller {
  @service bookData;

  @tracked filter = 'All';
  @tracked newTitle = '';
  @tracked newAuthor = '';

  get isFilterAll() { return this.filter === 'All'; }
  get isFilterRead() { return this.filter === 'Read'; }
  get isFilterUnread() { return this.filter === 'Unread'; }

  get filteredBooks() {
    if (this.filter === 'Read') {
      return this.bookData.readBooks;
    } else if (this.filter === 'Unread') {
      return this.bookData.unreadBooks;
    }
    return this.bookData.allBooks;
  }

  get summaryText() {
    return `${this.bookData.readCount} of ${this.bookData.totalCount} books read`;
  }

  @action
  setFilter(filterType) {
    this.filter = filterType;
  }

  @action
  handleTitleInput(event) {
    this.newTitle = event.target.value;
  }

  @action
  handleAuthorInput(event) {
    this.newAuthor = event.target.value;
  }

  @action
  addBook(event) {
    event.preventDefault();
    if (this.newTitle.trim() && this.newAuthor.trim()) {
      this.bookData.addBook(this.newTitle, this.newAuthor);
      this.newTitle = '';
      this.newAuthor = '';
    }
  }

  @action
  toggleBook(book) {
    this.bookData.toggleRead(book);
  }
}
