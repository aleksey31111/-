// script.js - Модальное окно "Забронировать столик"

document.addEventListener('DOMContentLoaded', function() {
    console.log('Черный квадрат загружен');
    
    // === СОЗДАЕМ МОДАЛЬНОЕ ОКНО ДИНАМИЧЕСКИ ===
    createBookingModal();
    
    // === ОБРАБОТЧИКИ ДЛЯ КНОПОК ===
    
    // 1. Кнопка "Забронировать столик"
    const bookBtn = document.getElementById('book-table-btn');
    if (bookBtn) {
        bookBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openBookingModal();
        });
    }
    
    // 2. Кнопки "Заказать" в карточках меню
    const orderBtns = document.querySelectorAll('.order-btn');
    orderBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productName = this.getAttribute('data-product');
            openPaymentModal(productName);
        });
    });
});

// === ФУНКЦИЯ СОЗДАНИЯ МОДАЛЬНОГО ОКНА ===
function createBookingModal() {
    // Проверяем, не создано ли уже окно
    if (document.getElementById('booking-modal')) return;
    
    // Создаем затемненный фон
    const overlay = document.createElement('div');
    overlay.id = 'booking-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.85);
        z-index: 2000;
        display: none;
        justify-content: center;
        align-items: center;
        backdrop-filter: blur(5px);
    `;
    
    // Создаем модальное окно
    const modal = document.createElement('div');
    modal.style.cssText = `
        background-color: white;
        width: 90%;
        max-width: 550px;
        max-height: 90vh;
        overflow-y: auto;
        border: 6px solid black;
        box-shadow: 20px 20px 0 #d32f2f;
        position: relative;
        padding: 2.5rem;
        animation: modalAppear 0.3s ease;
    `;
    
    // Добавляем анимацию
    const style = document.createElement('style');
    style.textContent = `
        @keyframes modalAppear {
            from {
                opacity: 0;
                transform: translateY(-30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Содержимое модального окна
    modal.innerHTML = `
        <!-- Кнопка закрытия -->
        <button id="close-booking-modal" style="
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            border: none;
            font-size: 2.5rem;
            cursor: pointer;
            color: #333;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: 0.2s;
        ">?</button>
        
        <!-- Заголовок -->
        <div style="text-align: center; margin-bottom: 2rem;">
            <span style="font-size: 3rem; display: block; margin-bottom: 0.5rem;">¦</span>
            <h2 style="
                font-size: 2.5rem;
                font-weight: 900;
                margin: 0;
                letter-spacing: -1px;
                color: black;
            ">ЗАБРОНИРОВАТЬ<br>СТОЛИК</h2>
            <div style="
                width: 80px;
                height: 4px;
                background: #d32f2f;
                margin: 1rem auto 0;
            "></div>
        </div>
        
        <!-- Форма бронирования -->
        <form id="booking-form" style="display: flex; flex-direction: column; gap: 1.5rem;">
            
            <!-- Поле: Имя -->
            <div style="display: flex; flex-direction: column;">
                <label style="
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                ">
                    <span style="color: #d32f2f;">?</span> ВАШЕ ИМЯ <span style="color: #d32f2f;">*</span>
                </label>
                <input type="text" 
                       id="booking-name" 
                       placeholder="Например: Александр Иванов"
                       style="
                        padding: 1rem;
                        border: 2px solid black;
                        font-size: 1rem;
                        outline: none;
                        transition: 0.2s;
                    ">
                <div style="font-size: 0.8rem; color: #666; margin-top: 0.3rem;">
                    Введите имя для бронирования
                </div>
            </div>
            
            <!-- Поле: Телефон -->
            <div style="display: flex; flex-direction: column;">
                <label style="
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                ">
                    <span style="color: #d32f2f;">?</span> ТЕЛЕФОН <span style="color: #d32f2f;">*</span>
                </label>
                <input type="tel" 
                       id="booking-phone" 
                       placeholder="+7 (999) 123-45-67"
                       style="
                        padding: 1rem;
                        border: 2px solid black;
                        font-size: 1rem;
                        outline: none;
                        transition: 0.2s;
                    ">
                <div style="font-size: 0.8rem; color: #666; margin-top: 0.3rem;">
                    Для подтверждения бронирования
                </div>
            </div>
            
            <!-- Поле: Email -->
            <div style="display: flex; flex-direction: column;">
                <label style="
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                ">
                    <span style="color: #d32f2f;">?</span> EMAIL
                </label>
                <input type="email" 
                       id="booking-email" 
                       placeholder="ivan@example.com"
                       style="
                        padding: 1rem;
                        border: 2px solid black;
                        font-size: 1rem;
                        outline: none;
                        transition: 0.2s;
                    ">
                <div style="font-size: 0.8rem; color: #666; margin-top: 0.3rem;">
                    Пришлем подтверждение (необязательно)
                </div>
            </div>
            
            <!-- Дата и время -->
            <div style="display: flex; flex-direction: column;">
                <label style="
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                ">
                    <span style="color: #d32f2f;">?</span> ДАТА И ВРЕМЯ <span style="color: #d32f2f;">*</span>
                </label>
                <input type="datetime-local" 
                       id="booking-datetime" 
                       style="
                        padding: 1rem;
                        border: 2px solid black;
                        font-size: 1rem;
                        outline: none;
                        font-family: inherit;
                    ">
                <div style="font-size: 0.8rem; color: #666; margin-top: 0.3rem;">
                    Выберите удобное время (минимум +1 час от текущего)
                </div>
            </div>
            
            <!-- Количество гостей -->
            <div style="display: flex; flex-direction: column;">
                <label style="
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                ">
                    <span style="color: #d32f2f;">?</span> ГОСТИ
                </label>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <button type="button" class="guest-btn" data-guests="1" style="
                        flex: 1;
                        min-width: 60px;
                        padding: 0.8rem;
                        border: 2px solid black;
                        background: white;
                        cursor: pointer;
                        font-weight: 700;
                        transition: 0.2s;
                    ">1</button>
                    <button type="button" class="guest-btn" data-guests="2" style="
                        flex: 1;
                        min-width: 60px;
                        padding: 0.8rem;
                        border: 2px solid black;
                        background: #d32f2f;
                        color: white;
                        cursor: pointer;
                        font-weight: 700;
                        transition: 0.2s;
                    ">2</button>
                    <button type="button" class="guest-btn" data-guests="3" style="
                        flex: 1;
                        min-width: 60px;
                        padding: 0.8rem;
                        border: 2px solid black;
                        background: white;
                        cursor: pointer;
                        font-weight: 700;
                        transition: 0.2s;
                    ">3</button>
                    <button type="button" class="guest-btn" data-guests="4" style="
                        flex: 1;
                        min-width: 60px;
                        padding: 0.8rem;
                        border: 2px solid black;
                        background: white;
                        cursor: pointer;
                        font-weight: 700;
                        transition: 0.2s;
                    ">4</button>
                    <button type="button" class="guest-btn" data-guests="5" style="
                        flex: 1;
                        min-width: 60px;
                        padding: 0.8rem;
                        border: 2px solid black;
                        background: white;
                        cursor: pointer;
                        font-weight: 700;
                        transition: 0.2s;
                    ">5+</button>
                </div>
                <input type="hidden" id="booking-guests" value="2">
                <div style="font-size: 0.8rem; color: #666; margin-top: 0.5rem;">
                    Выберите количество гостей
                </div>
            </div>
            
            <!-- Особые пожелания -->
            <div style="display: flex; flex-direction: column;">
                <label style="
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                ">
                    <span style="color: #d32f2f;">?</span> ОСОБЫЕ ПОЖЕЛАНИЯ
                </label>
                <textarea id="booking-special" 
                          rows="3"
                          placeholder="Например: столик у окна, день рождения, особое меню..."
                          style="
                            padding: 1rem;
                            border: 2px solid black;
                            font-size: 1rem;
                            outline: none;
                            resize: vertical;
                            font-family: inherit;
                "></textarea>
                <div style="font-size: 0.8rem; color: #666; margin-top: 0.3rem;">
                    Расскажите о ваших пожеланиях
                </div>
            </div>
            
            <!-- Кнопка отправки -->
            <button type="submit" id="submit-booking" style="
                background: black;
                color: white;
                border: 3px solid black;
                padding: 1.5rem;
                font-size: 1.3rem;
                font-weight: 800;
                cursor: pointer;
                margin-top: 1rem;
                transition: 0.2s;
                letter-spacing: 2px;
            ">ЗАБРОНИРОВАТЬ</button>
            
            <!-- Информация -->
            <p style="
                text-align: center;
                font-size: 0.85rem;
                color: #666;
                margin: 0.5rem 0 0;
            ">Нажимая кнопку, вы соглашаетесь с условиями бронирования</p>
        </form>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Устанавливаем минимальную дату
    setMinDateTime();
    
    // Обработчики для кнопок выбора гостей
    const guestBtns = document.querySelectorAll('.guest-btn');
    guestBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Убираем активный класс со всех
            guestBtns.forEach(b => {
                b.style.background = 'white';
                b.style.color = 'black';
            });
            // Активируем текущую
            this.style.background = '#d32f2f';
            this.style.color = 'white';
            
            const guests = this.getAttribute('data-guests');
            document.getElementById('booking-guests').value = guests;
        });
    });
    
    // Обработчик закрытия
    document.getElementById('close-booking-modal').addEventListener('click', closeBookingModal);
    
    // Закрытие по клику на фон
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeBookingModal();
        }
    });
    
    // Обработка отправки формы
    document.getElementById('booking-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Валидация
        const name = document.getElementById('booking-name').value.trim();
        const phone = document.getElementById('booking-phone').value.trim();
        const datetime = document.getElementById('booking-datetime').value;
        const guests = document.getElementById('booking-guests').value;
        
        if (!name || !phone || !datetime) {
            showNotification('Заполните все обязательные поля!', 'error');
            return;
        }
        
        if (!validatePhone(phone)) {
            showNotification('Введите корректный номер телефона!', 'error');
            return;
        }
        
        // Имитация отправки
        showNotification('Столик успешно забронирован! Ждем вас в гости ?', 'success');
        
        // Собираем данные (можно отправить в Formspree)
        const formData = {
            name: name,
            phone: phone,
            email: document.getElementById('booking-email').value,
            datetime: datetime,
            guests: guests,
            special: document.getElementById('booking-special').value
        };
        
        console.log('Данные бронирования:', formData);
        
        // Закрываем модалку через 2 секунды
        setTimeout(() => {
            closeBookingModal();
            // Очищаем форму
            this.reset();
        }, 2000);
    });
}

// === ФУНКЦИИ ДЛЯ РАБОТЫ С МОДАЛКОЙ ===

// Открыть модальное окно бронирования
function openBookingModal() {
    const overlay = document.getElementById('booking-overlay');
    if (overlay) {
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        setMinDateTime(); // Обновляем минимальную дату при открытии
    }
}

// Закрыть модальное окно бронирования
function closeBookingModal() {
    const overlay = document.getElementById('booking-overlay');
    if (overlay) {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Установка минимальной даты
function setMinDateTime() {
    const dateInput = document.getElementById('booking-datetime');
    if (dateInput) {
        const now = new Date();
        now.setHours(now.getHours() + 1); // +1 час от текущего времени
        now.setMinutes(0); // Обнуляем минуты для ровного времени
        
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        dateInput.min = `${year}-${month}-${day}T${hours}:${minutes}`;
        dateInput.value = `${year}-${month}-${day}T${hours}:${minutes}`; // Устанавливаем значение по умолчанию
    }
}

// Валидация телефона
function validatePhone(phone) {
    const phoneRegex = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,4}$/;
    return phoneRegex.test(phone);
}

// Показать уведомление
function showNotification(message, type) {
    // Удаляем предыдущее уведомление, если есть
    const oldNotification = document.querySelector('.booking-notification');
    if (oldNotification) {
        oldNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'booking-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1.5rem 2rem;
        background: ${type === 'success' ? '#d32f2f' : '#333'};
        color: white;
        border: 3px solid black;
        box-shadow: 10px 10px 0 rgba(0,0,0,0.3);
        z-index: 3000;
        font-weight: 700;
        font-size: 1.1rem;
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Добавляем анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// === ФУНКЦИЯ ОПЛАТЫ (из предыдущего ответа) ===
function openPaymentModal(productName) {
    // Создаем затемненный фон
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        z-index: 2500;
        display: flex;
        justify-content: center;
        align-items: center;
    `;
    
    // Цены для каждого продукта
    const prices = {
        'Эспрессо Малевич': 390,
        'Капучино Супрематизм': 490,
        'Айс-латте Квадрат': 590,
        'Чизкейк Философия': 450,
        'Горячий шоколад Авангард': 550
    };
    
    const price = prices[productName] || 490;
    
    // Создаем модальное окно оплаты
    const modal = document.createElement('div');
    modal.style.cssText = `
        background-color: white;
        padding: 3rem;
        border: 8px solid black;
        max-width: 450px;
        width: 90%;
        box-shadow: 20px 20px 0 #d32f2f;
        position: relative;
    `;
    
    modal.innerHTML = `
        <button id="close-payment" style="
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #333;
        ">?</button>
        
        <div style="text-align: center; margin-bottom: 2rem;">
            <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">?</span>
            <h2 style="font-size: 2rem; font-weight: 900; margin: 0;">Оплата заказа</h2>
        </div>
        
        <div style="border: 2px solid black; padding: 1.5rem; margin-bottom: 2rem;">
            <p style="font-size: 1.3rem; margin: 0 0 0.5rem 0;"><strong>${productName}</strong></p>
            <p style="font-size: 2.5rem; font-weight: 900; margin: 0; color: #d32f2f;">${price} ?</p>
        </div>
        
        <!-- Поля для карты (учебные) -->
        <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 700; margin-bottom: 0.5rem;">Номер карты</label>
            <input type="text" value="4242 4242 4242 4242" readonly style="
                width: 100%; 
                padding: 1rem; 
                border: 2px solid black; 
                background: #f5f5f5; 
                font-family: monospace; 
                font-size: 1.2rem;
            ">
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
            <div>
                <label style="display: block; font-weight: 700; margin-bottom: 0.5rem;">ММ/ГГ</label>
                <input type="text" value="12/25" readonly style="
                    width: 100%; 
                    padding: 1rem; 
                    border: 2px solid black; 
                    background: #f5f5f5;
                ">
            </div>
            <div>
                <label style="display: block; font-weight: 700; margin-bottom: 0.5rem;">CVC</label>
                <input type="text" value="123" readonly style="
                    width: 100%; 
                    padding: 1rem; 
                    border: 2px solid black; 
                    background: #f5f5f5;
                ">
            </div>
        </div>
        
        <p style="text-align: center; color: #666; font-size: 0.9rem; margin-bottom: 1.5rem;">* Учебная версия</p>
        
        <div style="display: flex; gap: 1rem;">
            <button id="confirm-payment" style="
                flex: 2; 
                background: black; 
                color: white; 
                border: none; 
                padding: 1.5rem; 
                font-size: 1.3rem; 
                font-weight: 800; 
                cursor: pointer;
            ">ОПЛАТИТЬ</button>
            <button id="cancel-payment" style="
                flex: 1; 
                background: white; 
                color: black; 
                border: 2px solid black; 
                padding: 1.5rem; 
                font-size: 1.3rem; 
                font-weight: 800; 
                cursor: pointer;
            ">?</button>
        </div>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Обработчики
    document.getElementById('close-payment').addEventListener('click', () => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
    });
    
    document.getElementById('cancel-payment').addEventListener('click', () => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
    });
    
    document.getElementById('confirm-payment').addEventListener('click', () => {
        showNotification(`${productName} оплачен! Спасибо за заказ ?`, 'success');
        document.body.removeChild(overlay);
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            document.body.removeChild(overlay);
            document.body.style.overflow = '';
        }
    });
    
    document.body.style.overflow = 'hidden';
}