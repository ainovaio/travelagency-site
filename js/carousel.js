let currentSlide = 0;

function changeSlide(dir) {
    const slides = document.querySelectorAll('.carousel-item');
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + dir + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Auto-rotate carousel every 5 seconds
setInterval(() => changeSlide(1), 5000);