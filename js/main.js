const book = document.querySelector('.theme-book');
const themeName = book.querySelector('.theme-name');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  book.setAttribute('aria-pressed', String(theme === 'cursed'));
  themeName.textContent = theme === 'cursed' ? 'Cursed' : 'Cozy';
}

try {
  const savedTheme = localStorage.getItem('atelier-theme');
  if (savedTheme === 'cursed') setTheme(savedTheme);
} catch {
  // Theme switching still works when storage is unavailable.
}

book.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'cozy' ? 'cursed' : 'cozy';
  setTheme(theme);
  try {
    localStorage.setItem('atelier-theme', theme);
  } catch {
    // The current page already has the selected theme.
  }
});

book.hidden = false;
