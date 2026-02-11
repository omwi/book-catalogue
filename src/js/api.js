import { PAGE_SIZE, SEARCH_API_URL, SORT } from './config';

/** Fetches books from the Open Library API.
 * @param {string} query - The search query.
 * @param {number} page - The page for pagination.
 * @returns {Promise<Object>} - The JSON response from the API.
 * @throws {Error} - If the API request fails.
 */
export async function fetchBooks(query, page) {
  const response = await fetch(
    `${SEARCH_API_URL}?q=${query}&limit=${PAGE_SIZE}&page=${page}&sort=${SORT}`,
  );

  if (!response.ok) {
    const errorJson = await response.json();
    const errorDetails = errorJson.detail ?? [];
    const errorMessage = errorDetails[0]?.msg ?? 'Unknown error';
    throw new Error(errorMessage);
  }

  return response.json();
}
