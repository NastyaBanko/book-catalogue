import { createElement, createCover, createInfo, createHeart } from './elements';

export function renderFavorites(books, onRemove) {
  const list = document.querySelector('#favorites-list');

  list.replaceChildren(...books.map((book) => {
    const item = createElement('li', 'favorite');
    item.append(createCover(book, 'favorite__cover'), createInfo(book, 'favorite__info book-info_compact'), createHeart(true, () => onRemove(book)));
    return item;
  }));

  document.querySelector('#favorites-count').textContent = `${books.length} ${books.length === 1 ? 'book' : 'books'} saved`;
  document.querySelector('#favorites-empty').hidden = books.length > 0;
  document.querySelector('#favorites-loader').hidden = true;
}
