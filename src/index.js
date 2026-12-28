// These imports make webpack copy the icons to dist/assets.
import './assets/book.svg';
import './assets/search.svg';
import './assets/heart.svg';
import './assets/heart-filled.svg';
import './assets/chevron.svg';
import { searchBooks } from './api/open-library';
import { renderBooks, updateBooks } from './components/book-list';
import { renderFavorites } from './components/favorites-list';
import { debounce } from './utils/debounce';
import { load, save } from './utils/storage';
import { initTheme } from './utils/theme';

const DEFAULT_QUERY = 'subject:classics'; // books shown before the first search

const input = document.querySelector('#search-input');
const status = document.querySelector('#status');
const booksLoader = document.querySelector('#books-loader');
const grid = document.querySelector('#books');
const results = grid.parentElement;
const toolbar = document.querySelector('#toolbar');
const authorFilter = document.querySelector('#author-filter');

let books = [];
let favorites = load('favorites', []);
let controller;

const isFavorite = (book) => favorites.some((item) => item.key === book.key);

function showStatus(message, isLoading = false) {
  status.textContent = message;
  status.hidden = !message;
  booksLoader.hidden = !isLoading;
  if (!isLoading) results.style.minHeight = '';
}

function update() {
  updateBooks(grid, books, isFavorite, authorFilter.value);
  renderFavorites(favorites, toggleFavorite);
}

function toggleFavorite(book) {
  favorites = isFavorite(book)
    ? favorites.filter((item) => item.key !== book.key)
    : [...favorites, book];
  save('favorites', favorites);
  update();
}

function setBooks(list) {
  books = list;
  const authors = [...new Set(books.flatMap((book) => book.authors))].sort((a, b) => a.localeCompare(b));
  authorFilter.replaceChildren(new Option('All authors', ''), ...authors.map((name) => new Option(name, name)));
  toolbar.hidden = authors.length === 0;
  renderBooks(grid, books, isFavorite, toggleFavorite);
  update();
}

async function search(query) {
  // Cancel the previous request so that an old response cannot replace a new one
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;

  // Keep the current height while loading, so the page does not jump
  results.style.minHeight = `${results.offsetHeight}px`;
  setBooks([]);
  showStatus('', true);
  try {
    const result = await searchBooks(query || DEFAULT_QUERY, signal);
    if (signal.aborted) return;
    setBooks(result);
    showStatus(result.length ? '' : 'Nothing found');
  } catch (error) {
    if (!signal.aborted) showStatus(error.userMessage || 'Network error. Please try again.');
  }
}

const liveSearch = debounce(() => search(input.value.trim()), 500);

input.addEventListener('input', liveSearch);
authorFilter.addEventListener('change', update);

initTheme(document.querySelector('#themes'));
search(DEFAULT_QUERY);
