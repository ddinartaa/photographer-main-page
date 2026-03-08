document.addEventListener('DOMContentLoaded', function () {
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.header__nav');

    burger.addEventListener('click', function () {
      burger.classList.toggle('active'); // добавляем класс для анимации крестика
      nav.classList.toggle('active');    // показываем / скрываем меню
    });
});