const themeToggle = document.getElementById('theme-toggle');
const htmlRoot = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
    htmlRoot.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.textContent = 'Light Mode';
    