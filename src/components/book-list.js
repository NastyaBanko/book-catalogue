import { createElement, createCover, createInfo, createHeart, updateHeart } from './elements';

export function renderBooks(container, books, isFavorite, onToggle) {
  container.replaceChildren(...books.map((book) => {
    const card = createElement('article', 'card');
    card.append(
      createCover(book),
      createInfo(book, 'card__info'),
      createHeart(isFavorite(book), () => onToggle(book), 'card__heart'),
    );
    return card;
  }));
}

export function updateBooks(container, books, isFavorite, author) {
  books.forEach((book, index) => {
    const card = container.children[index];
    card.hidden = Boolean(author) && !book.authors.includes(author);
    updateHeart(card.querySelector('.heart'), isFavorite(book));
  });
}
