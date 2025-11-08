// Находим элементы
const modalWindow = document.querySelector('.modal');
const buttonModal = document.querySelectorAll('.modal__button');
const closeModalButton = document.querySelector('.modal__close'); 
const body = document.querySelector('body');

// Перебираем все кнопки и вешаем слушатель
buttonModal.forEach((item) => {
    item.addEventListener('click', () => {
        modalWindow.style.display = 'flex';
        body.style.overflow = 'hidden'; // Блокируем прокрутку страницы
    });
});

modalWindow.addEventListener('click', (e) => {
    const isModal = e.target.closest('.modal__inner');

    if (!isModal) {
        modalWindow.style.display = 'none';
        body.style.overflow = 'auto'; // Разблокируем прокрутку страницы
    }
});


closeModalButton.addEventListener('click', () => {
    modalWindow.style.display = 'none';
    body.style.overflow = 'auto'; // Разблокируем прокрутку страницы
});
