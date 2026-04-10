const body = document.body;
const openBio = document.querySelector('.open-bio');
const closeBio = document.querySelector('.close-bio');
const bioModal = document.querySelector('.bio');
const overlay = document.querySelector('.overlay');
const themeToggle = document.querySelector('.darkBtn');

function closeModal() {
  bioModal.classList.add('hidden');
  overlay.classList.add('hidden');
}

function openModal() {
  bioModal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

function updateThemeButton() {
  themeToggle.textContent = body.classList.contains('dark') ? 'Disable Dark Mode' : 'Enable Dark Mode';
}

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function loadTheme() {
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
  }
  updateThemeButton();
}

openBio.addEventListener('click', openModal);
closeBio.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
  updateThemeButton();
});

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    formSuccess.classList.remove('hidden');
    contactForm.reset();
    setTimeout(() => {
      formSuccess.classList.add('hidden');
    }, 5000);
  });
}

loadTheme();
