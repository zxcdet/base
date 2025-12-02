function navigate(path) {
    window.history.pushState({}, "", path);
    fetchHTML(path);
}

function fetchHTML(path) {
    let file;
    switch(path) {
        case '/2-1':
            file = '/learn/2-1/2.1.html';
            break;
        default:
            file = '/index.html';
    }

    fetch(file)
        .then(res => res.text())
        .then(html => {
            // Розділяємо контент і скрипти
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;

            // Зберігаємо скрипти окремо
            const scripts = tempDiv.querySelectorAll('script');
            scripts.forEach(s => s.remove());

            // Замінюємо body контентом без скриптів
            document.body.innerHTML = tempDiv.innerHTML;

            // Підключаємо скрипти окремо, але **без routing скрипта**
            scripts.forEach(oldScript => {
                const newScript = document.createElement('script');
                if (oldScript.src) newScript.src = oldScript.src;
                else newScript.textContent = oldScript.textContent;
                document.body.appendChild(newScript);
            });
        });
}

// Перехоплення всіх кліків
document.addEventListener('click', e => {
    const link = e.target.closest('a[data-link]');
    if (link) {
        e.preventDefault();
        navigate(link.getAttribute('href'));
    }
});

// кнопки назад/вперед браузера
window.addEventListener('popstate', () => fetchHTML(window.location.pathname));

// початковий рендер
document.addEventListener('DOMContentLoaded', () => fetchHTML(window.location.pathname));
