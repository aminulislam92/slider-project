const prev = document.getElementById("prev");
const next = document.getElementById("next");
const slides = document.getElementById("slides");

let currentIndex = 0;

const showSlide = (index) => {
  const totalSlide = slides.children.length;
  currentIndex = (index + totalSlide) % totalSlide;

  slides.style.transform = `translateX(${-currentIndex * 100}%)`;
};

const prevSlide = () => {
  showSlide(currentIndex - 1);
};

const nextSlide = () => {
  showSlide(currentIndex + 1);
};

prev.addEventListener("click", prevSlide);
next.addEventListener("click", nextSlide);
