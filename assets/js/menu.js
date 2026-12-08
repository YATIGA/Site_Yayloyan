// details самостоятельно открывает и закрывает бургер.
// Скрипт нужен только для закрытия после выбора пункта, клика вне меню или Escape.
const burger = document.querySelector('.burger-menu');

document.addEventListener('click', event => {
    if (!burger.contains(event.target) || event.target.closest('.burger-links a')) {
        burger.open = false;
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && burger.open) {
        burger.open = false;
        burger.querySelector('summary').focus();
    }
});
