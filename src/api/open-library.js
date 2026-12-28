const SEARCH_URL = 'https://openlibrary.org/search.json';
const COVERS_URL = 'https://covers.openlibrary.org/b/id';

// Converts an API document into the shape used by the app
const toBook = (doc) => ({
  key: doc.key,
  title: doc.title,
  authors: doc.author_name || [],
  year: doc.first_publish_year || null,
  cover: doc.cover_i ? `${COVERS_URL}/${doc.cover_i}-L.jpg` : null,
});

export async function searchBooks(query, signal) {
  const params = new URLSearchParams({
    q: query,
    limit: 20,
    fields: 'key,title,author_name,first_publish_year,cover_i',
  });
  const response = await fetch(`${SEARCH_URL}?${params}`, { signal });

  if (!response.ok) {
    // Validation errors look like {"detail": [{"msg": "..."}]}, other errors may have no message
    const body = await response.json().catch(() => null);
    const message = body?.detail?.[0]?.msg;
    const error = new Error(`Request failed: ${response.status}`);
    if (typeof message === 'string') error.userMessage = message.replace(/^Value error, /, '');
    throw error;
  }

  const data = await response.json();
  return data.docs.map(toBook);
}
