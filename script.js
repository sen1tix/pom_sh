// Статичный счетчик
let customerCount = 48;

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    updateCustomerCount();
    setupHotkeys();
    console.log('🚀 Помогатор-Шмалятор загружен!');
});

// Обновление счетчика покупателей
function updateCustomerCount() {
    const counterElement = document.getElementById('customerCounter');
    if (counterElement) {
        counterElement.textContent = `Уже ${customerCount} студентов используют Помогатор-Шмалятор!`;
    }
}

// Горячие клавиши
function setupHotkeys() {
    document.addEventListener('keydown', function(event) {
        // Alt + 1 - Главная страница
        if (event.altKey && event.key === '1') {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Alt + 2 - Возможности
        if (event.altKey && event.key === '2') {
            event.preventDefault();
            document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
        }
        
        // Alt + 3 - Цены
        if (event.altKey && event.key === '3') {
            event.preventDefault();
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        }
        
        // Alt + 4 - Скачать
        if (event.altKey && event.key === '4') {
            event.preventDefault();
            document.getElementById('download').scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Открытие Telegram
function openTelegram() {
    window.open('https://t.me/pomogator_wmalyator', '_blank');
    showNotification('📱 Открываем Telegram... Напишите нам для покупки лицензии!');
}

// Скачивание приложения
function downloadApp() {
    showNotification('📦 Скачайте приложение и напишите в Telegram для покупки лицензии: https://t.me/pomogator_wmalyator');
    
    // Заглушка - здесь будет реальная ссылка на .exe
    setTimeout(() => {
        showNotification('🚀 Функция скачивания будет доступна после разработки приложения!');
    }, 1000);
}

// Простая система уведомлений
function showNotification(message) {
    alert(message);
}

// Показ горячих клавиш при загрузке
setTimeout(() => {
    console.log('🎯 Горячие клавиши: Alt+1,2,3,4 для навигации');
}, 1000);