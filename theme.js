const toggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') body.classList.add('light-theme');
toggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    localStorage.setItem('theme', body.classList.contains('light-theme') ? 'light' : 'dark');
});

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
    const link = card.querySelector('a').href;
    window.open(link, '_blank');
    });
});
