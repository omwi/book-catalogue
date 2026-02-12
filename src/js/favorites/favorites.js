import { updateFavoriteCount } from '../utils/render-utils';

let favorites = [];

export function getFavorites() {
  return favorites;
}

export function toggleFavorite(book) {
  if (isFavorite(book.key)) {
    removeFavorite(book.key);
  } else {
    addFavorite(book);
  }
}

/** Sets favorites and re-renders them to the DOM */
export function setFavorites(newFavorites) {
  favorites = newFavorites;
  renderFavorites(newFavorites);
}

/** Adds a book to the favorites and renders it */
export function addFavorite(book) {
  if (isFavorite(book.key)) {
    return;
  }
  favorites.push(book);
  renderFavorite(document.getElementById('favorites-container'), book);
}

/** Removes a book from the favorites and un-renders it */
export function removeFavorite(key) {
  if (!isFavorite(key)) {
    return;
  }

  favorites = favorites.filter((favorite) => favorite.key !== key);
  unrenderFavorite(key);
}

/** Checks if a book with the given key is a favorite */
export function isFavorite(key) {
  return favorites.some((favorite) => favorite.key === key);
}

/**Renders favorites to the DOM
 * @param {Array} favorites - An array of favorite books in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
function renderFavorites(favorites) {
  const favoritesContainer = document.getElementById('favorites-container');
  favorites.forEach((book) => renderFavorite(favoritesContainer, book));
}

/** Renders a favorite inside the favorite container. Toggle icon-button on book card if present
 * @param {Object} favorite - A favorite book in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
function renderFavorite(favoriteContainer, favorite) {
  const favoriteTemplate = document.getElementById('favorite-template');

  const clone = document.importNode(favoriteTemplate.content, true);
  clone.querySelector('p').textContent = favorite.title;
  clone.querySelector('.author').innerHTML = favorite.authors.join(', <br />');
  clone.querySelector('.year').textContent = favorite.year;
  clone.querySelector('.favorite-item').dataset.key = favorite.key;
  if (favorite.coverSrc) {
    clone.querySelector('img').src = favorite.coverSrc;
  }
  clone.querySelector('.icon-button').onclick = () =>
    removeFavorite(favorite.key);

  favoriteContainer.appendChild(clone);

  const book = document.querySelector(
    `#book-container .book-card[data-key="${favorite.key}"] .icon-button`,
  );
  if (book) {
    book.classList.add('active');
  }

  updateFavoriteCount(favorites.length);
}

/** Un-renders a favorite from the DOM. Toggles icon-button on book card if present
 * @param {string} key - A favorite book key.
 */
function unrenderFavorite(key) {
  const favorite = document.querySelector(
    `#favorites-container .favorite-item[data-key="${key}"]`,
  );
  favorite.remove();

  const book = document.querySelector(
    `#book-container .book-card[data-key="${key}"] .icon-button`,
  );
  if (book) {
    book.classList.remove('active');
  }

  updateFavoriteCount(favorites.length);
}
