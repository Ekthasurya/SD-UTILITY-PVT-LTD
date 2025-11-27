import { useState } from "react";
import "../style/ImageSlider.css";

const ImageSlider = () => {
  const slides = [
    {
      image: "https://picsum.photos/id/1018/800/400",
      title: "Welcome to SD Utility Pvt. Ltd.",
      text: "We provide professional housekeeping & facility management services to keep your workspace clean, safe, and efficient.",
    },
    {
      image: "https://picsum.photos/id/1015/800/400",
      title: "Complete Facility Management",
      text: "From housekeeping to inventory, we ensure your office runs smoothly and efficiently.",
    },
    {
      image: "https://picsum.photos/id/1019/800/400",
      title: "Trusted by Leading Businesses",
      text: "Our team delivers reliable solutions to maintain hygiene and productivity across industries.",
    },
  ];

  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((index - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setIndex((index + 1) % slides.length);
  };

  return (
    <div className="slider-container">
      <div className="slider">
        {slides.map((slide, i) => (
          <img
            key={i}
            src={slide.image}
            alt={`slide-${i}`}
            className={`slide ${i === index ? "active" : ""}`}
          />
        ))}

        {/* Arrows */}
        <button className="prev" onClick={prevSlide}>
          &#10094;
        </button>
        <button className="next" onClick={nextSlide}>
          &#10095;
        </button>

        {/* Text & buttons for active slide */}
        <div className="slider-content">
          <h2>{slides[index].title}</h2>
          <p>{slides[index].text}</p>
          <div className="slider-buttons">
            <button className="contact">Contact Us</button>
            <button className="enquiry">Enquiry</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
