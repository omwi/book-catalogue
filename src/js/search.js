import { fetchBooks } from './api';
import { SEARCH_DEBOUNCE_MS } from './config';
import {
  hideEmptyQueryMessage,
  hideErrorMessage,
  hideSpinner,
  showEmptyQueryMessage,
  showErrorMessage,
  showSpinner,
} from './render-utils';
import { clearSearchResults, setSearchResults } from './search-results';
import { debounce, mapSearchResults } from './utils';

/** Setup search functionality. */
export function setupSearch() {
  const searchInput = document.getElementById('search-input');
  const debouncedSearch = debounce(
    (e) => performSearch(e.target.value),
    SEARCH_DEBOUNCE_MS,
  );
  searchInput.addEventListener('input', (e) => {
    hideErrorMessage();
    debouncedSearch(e);
  });
}

/** Performs a search. Handles spinner, empty query message and error message.
 * @param {string} query - The search query.
 * */
export function performSearch(query) {
  clearSearchResults();

  hideEmptyQueryMessage();
  if (!query) {
    showEmptyQueryMessage();
    return;
  }

  showSpinner();
  fetchBooks(query)
    .then((searchResults) => mapSearchResults(searchResults))
    .then((books) => setSearchResults(books))
    .catch((error) => showErrorMessage(error.message))
    .finally(() => hideSpinner());
}
