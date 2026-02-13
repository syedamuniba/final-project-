/* ====== Hero Slider ====== */
let slides = document.querySelectorAll('.slides');
let index = 0;
let slideInterval;

function showSlide(n) {
  slides.forEach(s => s.classList.remove('active'));
  
  slides[n].classList.add('active');
  index = n;
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

// Auto-advance slides
function startAutoSlide() {
  slideInterval = setInterval(nextSlide, 2000);
}

function resetAutoSlide() {
  clearInterval(slideInterval);
  startAutoSlide();
}

// Previous / Next Buttons
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

if(prevBtn) {
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
  });
}

if(nextBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
  });
}

startAutoSlide();

/* ====== Form Submission ====== */
const forms = document.querySelectorAll('form');
forms.forEach(f => {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Form submitted successfully! Our team will contact you shortly.');
    f.reset();
  });
});


