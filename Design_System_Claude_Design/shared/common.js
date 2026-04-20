// Theme toggle + scroll fade-in, shared across all pages.

(function themeInit() {
  const stored = localStorage.getItem('dj-recall-theme');
  const theme = stored || 'light'; // light-first
  const el = document.documentElement;
  if (theme === 'dark') el.classList.add('dark');
  else el.classList.remove('dark'); // explicitly clear stale class from old builds
  el.setAttribute('data-theme', theme);
})();

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  const t = isDark ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('dj-recall-theme', t);
  document.querySelectorAll('[data-theme-icon]').forEach((el) => {
    el.textContent = isDark ? '☾' : '☀';
  });
}
window.toggleTheme = toggleTheme;

document.addEventListener('DOMContentLoaded', () => {
  // Icon state
  document.querySelectorAll('[data-theme-icon]').forEach((el) => {
    el.textContent = document.documentElement.classList.contains('dark') ? '☾' : '☀';
  });
  // Fade-in observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach((el) => io.observe(el));
});
