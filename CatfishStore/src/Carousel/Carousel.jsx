import { useState, useEffect } from 'react';
import './Carousel.css';

const slides = [
  {
    id: 1,
    title: "Heavy Machinery Sale",
    description: "Get 10% off on all Excavator this week!",
    image: "exxca.png", 
  },
  {
    id: 2,
    title: "Galvanized Steel Special",
    description: "Square steel for all your expansion needs.",
    image: "gal.png", 
  },
  {
    id: 3,
    title: "The Teto Collection",
    description: "Soft, round, and ready for a new home.",
    image: "tetoplush.png",
  }
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <div className="carousel">
      <button className="arrow left-arrow" onClick={prevSlide}>&#10094;</button>
      <button className="arrow right-arrow" onClick={nextSlide}>&#10095;</button>
      
      {slides.map((slide, index) => (
        <div className={index === current ? 'slide active' : 'slide'} key={slide.id}>
          {index === current && (
            <>
              <img src={slide.image} alt={slide.title} className="slide-image" />
              <div className="slide-content">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Carousel;