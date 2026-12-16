// ===== Navigation toggle (mobile/tablet) =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function setMenuOpen(open, returnFocus) {
  navToggle.setAttribute('aria-expanded', String(open));
  navMenu.classList.toggle('open', open);
  if (returnFocus) navToggle.focus();
}

navToggle.addEventListener('click', () => {
  setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true', false);
});

// Close on Escape and return focus to the toggle
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false, true);
  }
});

// Close menu after selecting a link and return focus to the toggle
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    setMenuOpen(false, true);
  });
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Placeholder links =====
// Links marked with data-placeholder are not yet configured.
// Once real URLs are provided, replace href="#" with the actual URL
// (e.g. mailto:your@email.com, https://github.com/yourprofile)
// AND remove the data-placeholder attribute — otherwise this handler
// will keep intercepting the click.
document.querySelectorAll('[data-placeholder]').forEach((el) => {
  el.addEventListener('click', (e) => {
    // Only intercept genuine placeholders (href still "#").
    // If a real URL has been set, let the link navigate normally.
    if (el.getAttribute('href') !== '#') return;
    e.preventDefault();
    const kind = el.dataset.placeholder;
    const messages = {
      'email': 'Email link is not set yet — update the contact section in index.html.',
      'linkedin': 'LinkedIn link is not set yet — update the contact section in index.html.',
      'github': 'GitHub link is not set yet — update the contact section in index.html.',
      'repo-link': 'Repository link is not set yet — update this project card in index.html.',
      'cv': 'CV download link is not set yet — add your CV file to the project root and link to it here.',
    };
    alert(messages[kind] || 'This link is a placeholder.');
  });
});
