const slides = [...document.querySelectorAll(".slide")];
const slideCount = document.querySelector("#slideCount");
let slideIndex = 0;

function showSlide(index) {
  slideIndex = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === slideIndex));
  slideCount.textContent = `${slideIndex + 1} / ${slides.length}`;
}

document.querySelector("#prevSlide").addEventListener("click", () => showSlide(slideIndex - 1));
document.querySelector("#nextSlide").addEventListener("click", () => showSlide(slideIndex + 1));

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    showSlide(slideIndex + 1);
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(slideIndex - 1);
  }
});

showSlide(0);
