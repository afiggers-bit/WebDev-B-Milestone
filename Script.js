const themeToggle = document.getElementById('theme-toggle');
const htmlRoot = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
    htmlRoot.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.textContent = 'Light Mode';
}
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = htmlRoot.getAttribute('data-theme') === 'dark';

        if (isDark) {
            htmlRoot.removeAttribute('data-theme');
            localStorage.setItem('portfolio-theme', 'light');
            themeToggle.textContent = 'Dark Mode';
        } else {
            htmlRoot.setAttribute('data-theme', 'dark');
            localStorage.setItem('portfolio-theme', 'dark');
            themeToggle.textContent = 'Light Mode';
        }
    });
}
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('form-status');
    const setFieldState = (input, errorId, message) => {

        const setFieldState = (input, errorId, message) => {
            const errorEl = document.getElementById(errorId);
            if (message) {
                input.classList.add('invalid');
                input.classList.remove('valid');
                errorEl.textContent = message;
                return false;
            } else {
                input.classList.remove('invalid');
                input.classList.add('valid');
                errorEl.textContent = '';
                return true;
            }
        };
        const validateName = () => {
            const val = nameInput.value.trim();
            if (val.length < 2) {
                return setFieldState(nameInput, 'name-error', 'Please enter at least 2 characters.');
            }
            return setFieldState(nameInput, 'name-error', '');
        };