import { fetchBooks } from '../api';
import { PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '../config';
import {
  hideEmptyQueryMessage,
  hideErrorMessage,
  hideSpinner,
  showEmptyQueryMessage,
  showErrorMessage,
  showSpinner,
} from '../utils/render-utils';
import { debounce, mapSearchResults } from '../utils/utils';
import { addSearchResults, clearSearchResults } from './search-results';

let page = 1;
let numFound = -1;

/** Setup search functionality. */
export function setupSearch() {
  const searchInput = document.getElementById('search-input');
  const debouncedSearch = debounce((e) => {
    performSearch(e.target.value);
  }, SEARCH_DEBOUNCE_MS);
  searchInput.addEventListener('input', (e) => {
    page = 1;
    numFound = -1;
    hideErrorMessage();
    debouncedSearch(e);
  });

  setupScrollSearch();
}

/** Perform search when footer comes into view */
function setupScrollSearch() {
  const footer = document.querySelector('body > footer');
  const options = {
    root: document.querySelector('#scrollArea'),
    rootMargin: '0px',
    scrollMargin: '0px',
    threshold: 0.9,
  };
  const observer = new IntersectionObserver((entries) => {
    if (numFound !== -1 && page * PAGE_SIZE >= numFound) {
      // No more results to fetch
      return;
    }

    // Perform search when footer comes into view & not already searching
    const spinner = document.querySelector('.spinner');
    if (entries[0].isIntersecting && spinner.classList.contains('disabled')) {
      performSearch(document.getElementById('search-input').value, page);
    }
  }, options);

  observer.observe(footer);
}

/** Performs a search. Handles spinner, empty query message and error message.
 * @param {string} query - The search query.
 * */
export function performSearch(query) {
  if (page === 1) {
    clearSearchResults();
  }

  if (!query) {
    showEmptyQueryMessage();
    return;
  }
  hideEmptyQueryMessage();
  hideErrorMessage();

  showSpinner();
  fetchBooks(query, page)
    .then((json) => {
      numFound = json.numFound;
      return json;
    })
    .then((searchResults) => mapSearchResults(searchResults))
    .then((books) => {
      addSearchResults(books);
      page += 1;
    })
    .catch((error) => showErrorMessage(error.message))
    .finally(() => hideSpinner());
}
