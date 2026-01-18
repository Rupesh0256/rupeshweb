// portfolio filtering extracted
document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filterValue = button.getAttribute('data-filter');
    document.querySelectorAll('.portfolio-item').forEach(item => {
      if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) item.style.display = 'block'; else item.style.display = 'none';
    });
  });
});
