document.addEventListener('DOMContentLoaded', () => {
    const sliders = document.querySelectorAll('.theme_slider');

    sliders.forEach(slider => {
        const radios = slider.querySelectorAll('input[type="radio"]');
        // Запоминаем текущий слайд для этого слайдера
        let currentSlide = 0;

        radios.forEach((radio, index) => {
            radio.addEventListener('change', () => {
                currentSlide = index;
                slider.dataset.currentSlide = currentSlide;
            });
        });

        // При загрузке страницы ставим сохранённый слайд, если он есть
        if (slider.dataset.currentSlide) {
            const savedIndex = parseInt(slider.dataset.currentSlide, 10);
            if (radios[savedIndex]) radios[savedIndex].checked = true;
        }
    });
});
const sliderBox = document.querySelector('.feasting_slider--box');
const slides = document.querySelectorAll('.feasting_slider--box--img');
const prevBtn = document.querySelector('.feasting_slider--prev');
const nextBtn = document.querySelector('.feasting_slider--next');
const dotsContainer = document.querySelector('.feasting_dots');

const imgWidth = 434; 
const visibleCount = 3;
const maxIndex = slides.length - visibleCount;
let index = 0;

for (let i = 0; i <= maxIndex; i++) {
const dot = document.createElement('div');
dot.classList.add('feasting_dot');
if (i === 0) dot.style.background = '#C5A24B';
dot.addEventListener('click', () => goToSlide(i));
dotsContainer.appendChild(dot);
}
const dots = document.querySelectorAll('.feasting_dot');

function updateDots() {
dots.forEach(dot => (dot.style.background = 'transparent'));
dots[index].style.background = '#C5A24B';
}

function goToSlide(i) {
index = i;
sliderBox.style.transform = `translateX(${-index * imgWidth}px)`;
updateDots();
}

nextBtn.addEventListener('click', () => {
index = (index < maxIndex) ? index + 1 : 0;
goToSlide(index);
});

prevBtn.addEventListener('click', () => {
index = (index > 0) ? index - 1 : maxIndex;
goToSlide(index);
});

document.addEventListener('DOMContentLoaded', () => {
// Ищем конкретно твой слайдер
const slider = document.querySelector('.barrel_slider');
if (!slider) return;

const sliderBox = slider.querySelector('.barrel_slider--box');
const slides = slider.querySelectorAll('.barrel_slider--box--img');
const prevBtn = slider.querySelector('.barrel_slider--prev');
const nextBtn = slider.querySelector('.barrel_slider--next');
const dotsContainer = document.querySelector('.barrel_dots');

// Настройки
const imgWidth = 434; // ширина 410 + gap 24
const visibleCount = 3;
const maxIndex = slides.length - visibleCount;
let index = 0;

// создаем точки
for (let i = 0; i <= maxIndex; i++) {
const dot = document.createElement('div');
dot.classList.add('barrel_dot');
if (i === 0) dot.style.background = '#C5A24B';
dot.addEventListener('click', () => goToSlide(i));
dotsContainer.appendChild(dot);
}

const dots = dotsContainer.querySelectorAll('.barrel_dot');

// обновление точек
function updateDots() {
dots.forEach(dot => (dot.style.background = 'transparent'));
dots[index].style.background = '#C5A24B';
}

// переход к нужному слайду
function goToSlide(i) {
index = i;
sliderBox.style.transform = `translateX(${-index * imgWidth}px)`;
updateDots();
}

// кнопка "вперёд"
nextBtn?.addEventListener('click', () => {
index = (index < maxIndex) ? index + 1 : 0;
goToSlide(index);
});

// кнопка "назад"
prevBtn?.addEventListener('click', () => {
index = (index > 0) ? index - 1 : maxIndex;
goToSlide(index);
});
});

document.addEventListener('DOMContentLoaded', () => {
const slider = document.querySelector('.gastronomy_slider');
if (!slider) return;

const sliderBox = slider.querySelector('.gastronomy_slider--box');
const slides = sliderBox.querySelectorAll('.gastronomy_slider--box--img');
const prevBtn = slider.querySelector('.gastronomy_slider--prev');
const nextBtn = slider.querySelector('.gastronomy_slider--next');
const dotsContainer = slider.parentElement.querySelector('.gastronomy_dots');

if (!dotsContainer) return;

const imgWidth = slides[0].offsetWidth + 24;
const visibleCount = 3;
const maxIndex = slides.length - visibleCount;
let index = 0;

for (let i = 0; i <= maxIndex; i++) {
const dot = document.createElement('div');
dot.classList.add('gastronomy_slider--dot');
if (i === 0) dot.style.background = '#C5A24B';
dot.addEventListener('click', () => goToSlide(i));
dotsContainer.appendChild(dot);
}

const dots = dotsContainer.querySelectorAll('.gastronomy_slider--dot');

function updateDots() {
dots.forEach(dot => dot.style.background = 'transparent');
dots[index].style.background = '#C5A24B';
}

function goToSlide(i) {
index = i;
sliderBox.style.transform = `translateX(${-index * imgWidth}px)`;
updateDots();
}

nextBtn.addEventListener('click', () => {
index = (index < maxIndex) ? index + 1 : 0;
goToSlide(index);
});

prevBtn.addEventListener('click', () => {
index = (index > 0) ? index - 1 : maxIndex;
goToSlide(index);
});
});