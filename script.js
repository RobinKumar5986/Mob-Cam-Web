const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

navToggle.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});

navMobile.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function currentTheme() {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  try {
    localStorage.setItem('mobcam-theme', theme);
  } catch (e) {
  }
}

themeToggle.setAttribute('aria-pressed', currentTheme() === 'dark' ? 'true' : 'false');

themeToggle.addEventListener('click', () => {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});

function detectOS() {
  const platform = navigator.userAgent || navigator.platform || '';
  if (/Mac/i.test(platform)) return 'mac';
  if (/Win/i.test(platform)) return 'windows';
  if (/Linux/i.test(platform)) return 'linux';
  return null;
}

const osLabels = {
  linux: 'Download for Linux',
};

const detected = detectOS();
const primaryDownload = document.getElementById('primaryDownload');

if (detected && primaryDownload) {
  if (osLabels[detected]) {
    primaryDownload.textContent = osLabels[detected];
  }
  primaryDownload.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('download').scrollIntoView({ behavior: 'smooth' });
    const card = document.querySelector(`.download-card[data-os="${detected}"]`);
    if (card) {
      card.style.borderColor = 'var(--accent)';
    }
  });
}