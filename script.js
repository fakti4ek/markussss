// Функция для переключения раскрывающихся секций
function toggleSection(header) {
    const category = header.parentElement;
    const isActive = category.classList.contains('active');
    
    // Закрываем все другие секции
    document.querySelectorAll('.nav-category').forEach(cat => {
        if (cat !== category) {
            cat.classList.remove('active');
        }
    });
    
    // Переключаем текущую секцию
    if (isActive) {
        category.classList.remove('active');
    } else {
        category.classList.add('active');
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Обработчики событий уже добавлены через атрибут onclick в HTML
    // Это предотвращает двойное срабатывание (double-toggle)

    // Анимация для карточек серверов (если они не являются ссылками)
    const serverCards = document.querySelectorAll('.server-card:not(a)');
    serverCards.forEach(card => {
        // Карточки теперь могут быть ссылками, поэтому не добавляем обработчики
    });

    // Анимация появления элементов при загрузке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами для анимации
    document.querySelectorAll('.server-card, .category-item, .catalog-item, .nav-category, .transport-card, .business-card, .location-card, .changelog-item').forEach(el => {
        observer.observe(el);
    });

    // Подсветка активной ссылки в навигации на основе текущей страницы
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

