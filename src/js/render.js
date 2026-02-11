/**Renders books to the DOM.
 * @param {Array} books - An array of books in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
export function renderBooks(books) {
  // Check if the browser supports templates
  if (!('content' in document.createElement('template'))) {
    showErrorMessage("Your browser doesn't support templates");
    return;
  }

  hideSearchState();
  const bookContainer = document.getElementById('book-container');
  books.forEach((book) => renderBook(bookContainer, book));
}

/**Renders a book inside the book container. Sets the book key as a data attribute.
 * @param {Object} bookData - A book in format { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 * If coverSrc is undefined, the default book cover will be used.
 */
function renderBook(bookContainer, bookData) {
  const bookTemplate = document.getElementById('book-template');

  const clone = document.importNode(bookTemplate.content, true);
  clone.querySelector('p').textContent = bookData.title;
  clone.querySelector('.author').innerHTML = bookData.authors.join(', <br />');
  clone.querySelector('.year').textContent = bookData.year;
  clone.querySelector('.book-card').dataset.key = bookData.key;

  if (bookData.coverSrc) {
    clone.querySelector('img').src = bookData.coverSrc;
  }

  bookContainer.appendChild(clone);
}

/* Clears all books from #book-container */
export function clearBooks() {
  const books = document.querySelectorAll('#book-container .book-card');
  books.forEach((book) => book.remove());
}

/** Shows the search state. Search state is the spinner, empty search message or error message. */
export function showSearchState() {
  const searchState = document.querySelector('.search-state');
  searchState.classList.remove('disabled');
}

export function hideSearchState() {
  const searchState = document.querySelector('.search-state');
  searchState.classList.add('disabled');
}

export function showSpinner() {
  showSearchState();
  hideEmptySearchMessage();
  hideErrorMessage();
  const spinner = document.querySelector('.spinner');
  spinner.classList.remove('disabled');
}

export function hideSpinner() {
  const spinner = document.querySelector('.spinner');
  spinner.classList.add('disabled');
}

export function showErrorMessage(errorMessage) {
  showSearchState();
  hideSpinner();
  hideEmptySearchMessage();
  const error = document.querySelector('.error');
  error.textContent = errorMessage;
  error.classList.remove('disabled');
}

export function hideErrorMessage() {
  const error = document.querySelector('.error');
  error.classList.add('disabled');
}

export function showEmptySearchMessage() {
  showSearchState();
  hideSpinner();
  hideErrorMessage();
  const emptySearch = document.querySelector('.empty-search');
  emptySearch.classList.remove('disabled');
}

export function hideEmptySearchMessage() {
  const emptySearch = document.querySelector('.empty-search');
  emptySearch.classList.add('disabled');
}
