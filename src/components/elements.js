export function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

export function createCover(book, mix = '') {
  const placeholder = () => createElement('div', `cover cover_empty ${mix}`, 'No cover');
  if (!book.cover) return placeholder();

  const image = createElement('img', `cover ${mix}`);
  image.src = book.cover;
  image.alt = book.title;
  image.loading = 'lazy';
  image.classList.add('cover_loading');
  image.addEventListener('load', () => image.classList.remove('cover_loading'));
  image.addEventListener('error', () => image.replaceWith(placeholder()));
  return image;
}

export function createInfo(book, className) {
  const info = createElement('div', `book-info ${className}`);
  info.append(
    createElement('div', 'book-info__title', book.title),
    createElement('div', 'book-info__author', book.authors.join(', ') || 'Unknown author'),
    createElement('div', 'book-info__year', book.year ? String(book.year) : 'Year unknown'),
  );
  return info;
}

export function updateHeart(button, isActive) {
  const label = isActive ? 'Remove from favorites' : 'Add to favorites';
  button.classList.toggle('heart_active', isActive);
  button.title = label;
  button.setAttribute('aria-label', label);
}

export function createHeart(isActive, onClick, mix = '') {
  const button = createElement('button', `heart ${mix}`);
  button.type = 'button';
  updateHeart(button, isActive);
  button.addEventListener('click', onClick);
  return button;
}
