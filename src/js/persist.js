import { renderBooks } from './render';

/** Setup local storage persistence. */
export function setupPersist() {
  window.addEventListener('load', restoreSearchState);
}

export function restoreSearchState() {
  const query = localStorage.getItem('query');
  if (query) {
    document.getElementById('search-input').value = query;
  }

  const data = localStorage.getItem('books');
  if (data) {
    renderBooks(JSON.parse(data));
  } else {
  }
}

/** Persists the search query & search results to local storage.
 * @param {Array} books - An array of books from search results.
 * @param {string} query - The search query.
 */
export function persistSearchState(books, query) {
  if (books && books.length > 0) {
    localStorage.setItem('books', JSON.stringify(books));
  } else {
    localStorage.removeItem('books');
  }
  localStorage.setItem('query', query);
}
