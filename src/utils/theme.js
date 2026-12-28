import { save } from './storage';

export function initTheme(container) {
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    container.querySelectorAll('button').forEach((button) => {
      button.classList.toggle('themes__button_active', button.dataset.theme === theme);
    });
    save('theme', theme);
  };

  container.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) apply(button.dataset.theme);
  });
}
