/* nav.js — inject nav + footer into every page */
const NAV_HTML = `
<nav>
  <a href="index.html" class="nav-logo">
    <div class="logo-circle">EC</div>
    <div class="logo-words">ENCASA<br>— DECOR —</div>
  </a>
  <ul class="nav-links" id="navLinks">
    <li><a href="index.html"    data-page="home">HOME</a></li>
    <li><a href="about.html"   data-page="about">ABOUT</a></li>
    <li><a href="articles.html" data-page="articles">ARTICLES</a></li>
    <li><a href="blog.html"    data-page="blog">BLOG</a></li>
    <li><a href="contact.html" data-page="contact">CONTACT</a></li>
  </ul>
  <div class="nav-right">
    <div class="nav-icons">
      <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
    </div>
    <button class="hamburger" id="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div class="mobile-menu" id="mobileMenu">
  <a href="index.html"    onclick="closeMenu()">HOME</a>
  <a href="about.html"   onclick="closeMenu()">ABOUT</a>
  <a href="articles.html" onclick="closeMenu()">ARTICLES</a>
  <a href="blog.html"    onclick="closeMenu()">BLOG</a>
  <a href="contact.html" onclick="closeMenu()">CONTACT</a>
</div>`;

const FOOTER_HTML = `
<footer>
  <div class="footer-nav">
    <a href="index.html">HOME</a>
    <a href="about.html">ABOUT</a>
    <a href="articles.html">ARTICLES</a>
    <a href="blog.html">BLOG</a>
    <a href="contact.html">CONTACT</a>
  </div>
  © 2025 <span>ENCASA DECOR</span> · Jodhpur, Rajasthan · Handcrafted with Love
</footer>`;

document.body.insertAdjacentHTML('afterbegin', NAV_HTML);
document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

/* Mark active link */
const page = document.body.dataset.page;
document.querySelectorAll('[data-page]').forEach(a => {
  if (a.dataset.page === page) a.classList.add('active');
});

/* Hamburger */
const ham  = document.getElementById('hamburger');
const menu = document.getElementById('mobileMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
});
function closeMenu() {
  ham.classList.remove('open');
  menu.classList.remove('open');
  document.body.style.overflow = '';
}

/* Scroll reveal */
function initReveal() {
  const obs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);
