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
    const setFieldState = (input, errorId, message) => }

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
            if (val.length < 4) {
                return setFieldState(nameInput, 'name-error', 'Please enter at least 4 characters.');
            }
            return setFieldState(nameInput, 'name-error', '');

        }; const validateEmail = () => {
            const val = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(val)) {
                return setFieldState(emailInput, 'email-error', 'Please enter a valid email address.');
            }
            return setFieldState(emailInput, 'email-error', '');
        };

        const validateMessage = () => {
            const val = messageInput.value.trim();
            if (val.length < 10) {
                return setFieldState(messageInput, 'message-error', 'Message must be at least 10 characters long.');
            }
            return setFieldState(messageInput, 'message-error', '');
        };
        nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

         const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            formStatus.textContent = 'Looks good! Opening your email client...';
            formStatus.className = 'form-status success';

            const subject = encodeURIComponent(`Portfolio Contact from ${nameInput.value.trim()}`);
            const body = encodeURIComponent(
                `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${messageInput.value.trim()}`
            );

            window.location.href = `mailto:afiggers@my.campus.edu?subject=${subject}&body=${body}`;
        } else {
            formStatus.textContent = 'Please fix the highlighted fields before sending.';
            formStatus.className = 'form-status error';
        }
    });
    
