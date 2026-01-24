class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }
}

// Book Collection class
class BookCollection {
  constructor() {
    this.books = JSON.parse(localStorage.getItem('books')) || [];
  }

  addBook(book) {
    this.books.push(book);
    this.save();
  }

  removeBook(index) {
    this.books = this.books.filter((book, i) => i !== index);
    this.save();
  }

  save() {
    localStorage.setItem('books', JSON.stringify(this.books));
  }

  getBooks() {
    return this.books;
  }
}

// User Interface 
class UserInterface {
  constructor(collection) {
    this.collection = collection;
    this.booklist = document.getElementById('book-list');
    this.titleInput = document.getElementById('title');
    this.authorInput = document.getElementById('author');
    this.submitButton = document.getElementById('submit_button');
    
    this.submitButton.addEventListener('click', (e) => this.handleAdd(e));
  
    this.displayBooks();
  }

  displayBooks() {
    this.booklist.innerHTML = '';
    this.collection.getBooks().forEach((book, index) => {
      const bookItem = document.createElement('li');
      const titleAuthor = document.createElement('span');

      titleAuthor.textContent = `"${book.title}" by ${book.author} `;
      const removeButton = document.createElement('button');
      removeButton.textContent = 'Remove';
      removeButton.addEventListener('click', () => {
        this.collection.removeBook(index);
        this.displayBooks();
      });
      
      bookItem.appendChild(titleAuthor);
      bookItem.appendChild(removeButton);
      this.booklist.appendChild(bookItem);
    });
  }

  handleAdd(e) {
    e.preventDefault(); // Prevent the default form submission
    const title = this.titleInput.value.trim();
    const author = this.authorInput.value.trim();

    if (title !== '' && author !== '') { // Check if both inputs are filled
      const book = new Book(title, author);
      this.collection.addBook(book);
      this.titleInput.value = '';
      this.authorInput.value = '';
      this.displayBooks();
    }
  }
}

const collection = new BookCollection();
new UserInterface(collection);