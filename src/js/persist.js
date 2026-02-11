import { getFavorites, setFavorites } from './favorites';
import { performSearch } from './search';
import { setTheme } from './theme';

/** Sets up persistence of favorites, search query and theme. */
export function setupPersist() {
  window.addEventListener('beforeunload', () => {
    persistFavorites();
    persistSearchQuery();
    persistTheme();
  });

  window.addEventListener('load', () => {
    restoreFavorites();
    restoreSearchQuery();
    restoreTheme();
  });
}

/** Saves the search query to local storage.
 * @param {string} query - The search query.
 */
export function persistSearchQuery() {
  const query = document.getElementById('search-input').value;
  localStorage.setItem('query', query);
}

/** Restores the search query from local storage. */
export function restoreSearchQuery() {
  const query = localStorage.getItem('query');
  if (query) {
    document.getElementById('search-input').value = query;
    performSearch(query);
  }
}

/** Saves the favorites to local storage. */
export function persistFavorites() {
  const favorites = getFavorites();
  if (favorites.length === 0) {
    return;
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

/** Restores the favorites from local storage. */
export function restoreFavorites() {
  const data = localStorage.getItem('favorites');
  if (data) {
    setFavorites(JSON.parse(data));
  }
}

export function persistTheme() {
  const theme = document.documentElement.getAttribute('data-theme');
  localStorage.setItem('theme', theme);
}

export function restoreTheme() {
  const theme = localStorage.getItem('theme');
  if (theme) {
    setTheme(theme);
  }
}
