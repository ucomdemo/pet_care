const year = document.getElementById("year");
const bookingButton = document.getElementById("bookingButton");
const formNote = document.getElementById("formNote");
const carousel = document.getElementById("salonCarousel");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (bookingButton && formNote) {
  bookingButton.addEventListener("click", () => {
    formNote.textContent = "已收到您的預約需求，我們會在營業時間內透過電話或 Line 與您確認。";
    formNote.classList.add("is-sent");
  });
}

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
  const prevButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const autoplayDelay = 5000;
  let activeIndex = 0;
  let autoplayId = null;

  const renderSlide = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === activeIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeIndex);
    });
  };

  const restartAutoplay = () => {
    window.clearInterval(autoplayId);
    autoplayId = window.setInterval(() => {
      renderSlide(activeIndex + 1);
    }, autoplayDelay);
  };

  prevButton?.addEventListener("click", () => {
    renderSlide(activeIndex - 1);
    restartAutoplay();
  });

  nextButton?.addEventListener("click", () => {
    renderSlide(activeIndex + 1);
    restartAutoplay();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      renderSlide(index);
      restartAutoplay();
    });
  });

  renderSlide(0);
  restartAutoplay();
}
