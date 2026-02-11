import { SEARCH_API_URL } from './config';

/** Fetches books from the Open Library API.
 * @param {string} query - The search query.
 * @returns {Promise<Object>} - The JSON response from the API.
 * @throws {Error} - If the API request fails.
 */
export async function fetchBooks(query) {
  const response = await fetch(`${SEARCH_API_URL}?q=${query}&limit=20`);

  if (!response.ok) {
    const errorJson = await response.json();
    const errorDetails = errorJson.detail ?? [];
    const errorMessage = errorDetails[0]?.msg ?? 'Unknown error';
    throw new Error(errorMessage);
  }

  return response.json();
}
