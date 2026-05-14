import React, { useState } from 'react';
import './Slider.css';
 

const Slider = ({ quotes }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPreviousSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? quotes.length - 1 : prevIndex - 1
    );
  };

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === quotes.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="slider-container">
      <div className="slider">
        <div className="quote">{quotes[currentIndex]}</div>
        <div className="controls">
          <button className="prev" onClick={goToPreviousSlide}>
            Previous
          </button>
          <button className="next" onClick={goToNextSlide}>
            Next
          </button>
        </div>
      </div>
     
     
    </div>
  );
};

export default Slider;
