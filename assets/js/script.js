const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const submit = document.getElementById('submit_button');
const bookLists = document.getElementById('book_lists');
// Load the books object or an empty array from local storage
const books = JSON.parse(localStorage.getItem('books')) || [];

// Function to remove book
function removeBook(index) {
  books.splice(index, 1);
}

// Function to display books
function displayBooks() {
  bookLists.innerHTML = '';
  books.forEach((book, index) => {
    const bookItem = document.createElement('li');
    const titleAuthorText = document.createElement('p');
    titleAuthorText.textContent = `'${book.title}' by ${book.author}`;
    bookItem.appendChild(titleAuthorText);

    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = 'Remove';
    removeBtn.addEventListener('click', () => removeBook(index));
    bookItem.appendChild(removeBtn);

    bookLists.appendChild(bookItem); // Append book item to the list
  });
  localStorage.setItem('books', JSON.stringify(books));
  displayBooks();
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
  titleInput.value = '';
  authorInput.value = '';
  displayBooks(); // Refresh display after adding a book
}

// Get all sections and nav links
const listSection = document.getElementById('booksLists');
const formSection = document.querySelector('.form');
const contactSection = document.getElementById('contact_info');
const listLink = document.getElementById('listlink');
const addBookLink = document.getElementById('addbooklink');
const contactLink = document.getElementById('contactlink');

// Function to hide all sections
function hideAllSections() {
  listSection.style.display = 'none';
  formSection.style.display = 'none';
  contactSection.style.display = 'none';
}

// Function to show specific section
function showSection(section) {
  hideAllSections();
  section.style.display = 'block';
}

// Add event listeners to nav links
listLink.addEventListener('click', (e) => {
  e.preventDefault();
  showSection(listSection);
});

addBookLink.addEventListener('click', (e) => {
  e.preventDefault();
  showSection(formSection);
});

contactLink.addEventListener('click', (e) => {
  e.preventDefault();
  showSection(contactSection);
});
function updateDateTime() {
  const now = new Date();

  // Format: January 26th 2026, 3:45:30 PM
  const options = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  };

  const dateTimeString = now.toLocaleString('en-US', options);

  // Update the date-time element
  const dateTimeElement = document.getElementById('datetime');
  if (dateTimeElement) {
    dateTimeElement.textContent = dateTimeString;
  }
}

// Update date/time immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);

// Show list section by default
showSection(listSection);
// initialize the displayed books list
displayBooks();
// attach event listerner for adding books
submit.addEventListener('click', addBook);