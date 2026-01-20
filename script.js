const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const submit = document.getElementById('submit_button');
const bookLists = document.getElementById('book_lists');
// Load the books object or an empty array from local storage
const books = JSON.parse(localStorage.getItem('books')) || [];

// Function to display books
function displayBooks() {
  bookLists.innerHTML = '';
  books.forEach((book, index) => {
    const bookItem = document.createElement('li');
    const titleAuthorText = document.createElement('p');
    titleAuthorText.textContent = `Title: '${book.title} by ${book.author}`;
    bookItem.appendChild(titleAuthorText);
    // Function to remove book
    function removeBook(index) {
      books.splice(index, 1); // Use splice to remove the book
      localStorage.setItem('books', JSON.stringify(books));
      displayBooks(); // Refresh display after removing a book
    }

    const removebtn = document.createElement('button');
    removebtn.innerHTML = 'Remove';
    removebtn.addEventListener('click', () => removeBook(index)); // Correctly remove book on click
    bookItem.appendChild(removebtn); // Append button correctly

    bookLists.appendChild(bookItem); // Append book item to the list
  });
}

// Function to add book
function addBook() {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  if (title === '' || author === '') {
    return;
  }

  // Create a new book object that stores the data
  const newBook = {
    author,
    title,
  };

  // Add the newly created book to the array and store it
  books.push(newBook);
  localStorage.setItem('books', JSON.stringify(books));
  displayBooks(); // Refresh display after adding a book
}

// initialize the displayed books list
displayBooks();
// attach event listerner for adding books
submit.addEventListener('click', addBook);
