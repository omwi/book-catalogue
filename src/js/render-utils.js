export function showSpinner() {
  const spinner = document.querySelector('.spinner');
  spinner.classList.remove('disabled');
}

export function hideSpinner() {
  const spinner = document.querySelector('.spinner');
  spinner.classList.add('disabled');
}

export function showErrorMessage(errorMessage) {
  const error = document.querySelector('.error');
  error.textContent = errorMessage;
  error.classList.remove('disabled');
}

export function hideErrorMessage() {
  const error = document.querySelector('.error');
  error.classList.add('disabled');
}

/** Show the message for empty search-input. */
export function showEmptyQueryMessage() {
  const emptyQuery = document.querySelector('.empty-query');
  emptyQuery.classList.remove('disabled');
}

export function hideEmptyQueryMessage() {
  const emptyQuery = document.querySelector('.empty-query');
  emptyQuery.classList.add('disabled');
}

export function updateFavoriteCount(count) {
  const favoriteCount = document.getElementById('favorites-count');
  favoriteCount.textContent = count;
}
