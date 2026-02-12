import { COVER_API_URL } from '../config';

/**
 * Debounces a function execution.
 * The debounced function will be called after the specified delay only if the function is not called again.
 * @param {Function} fn - The function to debounce.
 * @param {number} delay - The delay in milliseconds.
 */
export function debounce(fn, delay = 500) {
  let timerId = null;

  return (...args) => {
    // Prevent previous timer from executing
    if (timerId) {
      clearTimeout(timerId);
    }

    timerId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

/**
 * Maps the search results to a list of books.
 * @param {Object} json - The JSON response from the API.
 * @returns {Array} - An array of books in format
 * { key: string, title: string, authors: Array[string], year: number, coverSrc: string|undefined }.
 */
export function mapSearchResults(json) {
  if (!json.docs) {
    return [];
  }

  return json.docs.map((doc) => {
    const { title, author_name, first_publish_year, cover_i, key } = doc;
    return {
      key: key,
      title: title ? title : 'Unknown Title',
      authors: author_name ? author_name : ['Unknown Author'],
      year: first_publish_year ? first_publish_year : 'Unknown Year',
      coverSrc: cover_i ? COVER_API_URL.replace('{id}', cover_i) : cover_i,
    };
  });
}
