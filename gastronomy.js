const sliderBox = document.querySelector('.gastronomy_slider--box');
const slides = document.querySelectorAll('.gastronomy_slider--box--img');
const prevBtn = document.querySelector('.gastronomy_slider--prev');
const nextBtn = document.querySelector('.gastronomy_slider--next');
const dotsContainer = document.querySelector('.gastronomy_dots');

const imgWidth = 434; 
const visibleCount = 3;
const maxIndex = slides.length - visibleCount;
let index = 0;

for (let i = 0; i <= maxIndex; i++) {
const dot = document.createElement('div');
dot.classList.add('gastronomy_dot');
if (i === 0) dot.style.background = '#C5A24B';
dot.addEventListener('click', () => goToSlide(i));
dotsContainer.appendChild(dot);
}
const dots = document.querySelectorAll('.gastronomy_dot');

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