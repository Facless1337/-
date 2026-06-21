document.addEventListener('DOMContentLoaded', function() {
    // Текущий индекс активного слайда
    let slideIndex = 1;
    
    // Получаем все элементы слайдов и точек
    const slides = document.querySelectorAll(".slider .item");
    const dots = document.querySelectorAll(".slider-dots_item");
    
    // Получаем кнопки стрелок
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    // Инициализация первого показа
    if (slides.length > 0) {
        showSlides(slideIndex);
    }

    // Обработчики кликов для стрелок навигации
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => {
            showSlides(slideIndex -= 1);
        });
        
        nextBtn.addEventListener("click", () => {
            showSlides(slideIndex += 1);
        });
    }

    // Обработчики кликов для круглых точек под слайдером
    dots.forEach(dot => {
        dot.addEventListener("click", function() {
            const index = parseInt(this.getAttribute("data-index"));
            showSlides(slideIndex = index);
        });
    });

    // Главная функция управления отображением
    function showSlides(n) {
        // Зацикливание: если ушли вправо дальше максимума — возвращаемся к первому
        if (n > slides.length) { slideIndex = 1; }
        
        // Зацикливание: если ушли влево меньше единицы — прыгаем на последний слайд
        if (n < 1) { slideIndex = slides.length; }

        // Скрываем абсолютно все слайды
        slides.forEach(slide => {
            slide.style.display = "none";
        });

        // Снимаем класс подсветки active со всех точек пагинации
        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        // Отображаем нужный слайд и подсвечиваем его точку
        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].classList.add("active");
    }
});