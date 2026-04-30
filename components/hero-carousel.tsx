"use client";

import { useEffect, useState } from "react";

type Slide = {
  imageSrc: string;
  imageAlt: string;
  tag: string;
  title: string;
  description: string;
};

type HeroCarouselProps = {
  slides: Slide[];
};

const AUTOPLAY_DELAY = 5000;

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) {
      return;
    }

    const autoplayId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => {
      window.clearInterval(autoplayId);
    };
  }, [slides.length]);

  const showSlide = (nextIndex: number) => {
    setActiveIndex((nextIndex + slides.length) % slides.length);
  };

  return (
    <div className="salon-carousel" aria-label="店內空間輪播">
      <div className="carousel-track">
        {slides.map((slide, index) => (
          <article
            key={slide.imageSrc}
            className={`carousel-slide${index === activeIndex ? " is-active" : ""}`}
          >
            <img src={slide.imageSrc} alt={slide.imageAlt} />
            <div className="carousel-overlay">
              <span className="photo-tag">{slide.tag}</span>
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="carousel-controls" aria-label="輪播控制">
        <button
          className="carousel-arrow"
          type="button"
          aria-label="上一張"
          onClick={() => showSlide(activeIndex - 1)}
        >
          &#8592;
        </button>
        <div className="carousel-dots" aria-label="輪播頁籤">
          {slides.map((slide, index) => (
            <button
              key={slide.tag}
              className={`carousel-dot${index === activeIndex ? " is-active" : ""}`}
              type="button"
              aria-label={`切換到${slide.title}`}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <button
          className="carousel-arrow"
          type="button"
          aria-label="下一張"
          onClick={() => showSlide(activeIndex + 1)}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
