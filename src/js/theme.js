export function getTheme() {
  const theme = document.documentElement.getAttribute('data-theme') ?? 'light';
  return theme;
}

export function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

export function toggleTheme() {
  const currentTheme = getTheme();
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
}

export function setupTheme() {
  const themeButton = document.getElementById('theme-button');
  themeButton.addEventListener('click', () => toggleTheme());
}
