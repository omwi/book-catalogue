import { addFavorite, isFavorite, toggleFavorite } from './favorites.js';
import { showErrorMessage } from './render-utils.js';

let searchResults = [];

export function getSearchResults() {
  return searchResults;
}

/** Sets search results and re-renders them to the DOM
 * @param {Array} books - An array of books in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
export function setSearchResults(books) {
  clearSearchResults();
  addSearchResults(books);
}

/** Clears all search results and un-renders them from the DOM */
export function clearSearchResults() {
  searchResults.length = 0;
  unrenderBooks();
}

/** Adds books to the search results and renders them to the DOM
 * @param {Array} books - An array of books in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
export function addSearchResults(books) {
  searchResults.push(...books);

  if (searchResults.length === 0) {
    showErrorMessage('No books found');
    return;
  }

  renderBooks(searchResults);
}

/**Renders books to the DOM.
 * @param {Array} books - An array of books in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
function renderBooks(books) {
  // Check if the browser supports templates
  if (!('content' in document.createElement('template'))) {
    showErrorMessage("Your browser doesn't support templates");
    return;
  }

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
  clone.querySelector('.icon-button').onclick = () => toggleFavorite(bookData);
  if (isFavorite(bookData.key)) {
    clone.querySelector('.icon-button').classList.add('active');
  }
  if (bookData.coverSrc) {
    clone.querySelector('img').src = bookData.coverSrc;
  }

  bookContainer.appendChild(clone);
}

/** Un-renders all books from the DOM */
function unrenderBooks() {
  const books = document.querySelectorAll('#book-container .book-card');
  books.forEach((book) => book.remove());
}
