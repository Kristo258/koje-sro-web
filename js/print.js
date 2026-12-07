document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-print-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });
});
