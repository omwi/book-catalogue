import { fetchBooks } from './api';
import { SEARCH_DEBOUNCE_MS } from './config';
import { persistSearchState } from './persist';
import {
  clearBooks,
  renderBooks,
  showEmptySearchMessage,
  showErrorMessage,
  showSpinner,
} from './render';
import { debounce, mapSearchResults } from './utils';

/** Setup search functionality. */
export function setupSearch() {
  const searchInput = document.getElementById('search-input');
  const debouncedSearch = debounce(
    (e) => performSearch(e.target.value),
    SEARCH_DEBOUNCE_MS,
  );
  searchInput.addEventListener('input', (e) => {
    debouncedSearch(e);
  });
}

/** Performs an API call to fetch books based on search query.
 * Handles search state (spinner, empty search message, error message)
 * */
function performSearch(query) {
  clearBooks();
  if (!query) {
    showEmptySearchMessage();
    persistSearchState([], query);
    return;
  }

  showSpinner();
  fetchBooks(query)
    .then((searchResults) => mapSearchResults(searchResults))
    .then((books) => {
      if (books.length === 0) {
        throw new Error('No books found');
      }
      persistSearchState(books, query);
      renderBooks(books);
    })
    .catch((error) => showErrorMessage(error.message));
}
