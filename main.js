// Бургер-меню
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const nav = document.querySelector('.nav');

// Открытие/закрытие бургер-меню
burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
    
    // Анимация бургер-иконки
    const lines = burger.querySelectorAll('div');
    lines.forEach(line => line.classList.toggle('active'));
});

// Закрытие меню при клике на ссылку
const navLinksItems = document.querySelectorAll('.nav-links a');
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        burger.classList.remove('toggle');
        const lines = burger.querySelectorAll('div');
        lines.forEach(line => line.classList.remove('active'));
    });
});

// Плавная прокрутка для всех ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Закрытие меню при клике вне его области
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navLinks.classList.contains('nav-active')) {
        navLinks.classList.remove('nav-active');
        burger.classList.remove('toggle');
        const lines = burger.querySelectorAll('div');
        lines.forEach(line => line.classList.remove('active'));
    }
});