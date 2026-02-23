import React, { useState, useEffect } from 'react';
import './styleLocation5.css'; 

const Location5 = ({ completedLocations }) => {
  const allPreviousCompleted = () =>
    completedLocations.location1 &&
    completedLocations.location2 &&
    completedLocations.location3 &&
    completedLocations.location4;

  const [showText, setShowText] = useState(false);
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
    if (allPreviousCompleted()) {
      setShowText(true);

      const hideTimeout = setTimeout(() => {
        setAnimateOut(true); 
        const removeTimeout = setTimeout(() => {
          setShowText(false); 
        }, 1000); 

        return () => clearTimeout(removeTimeout);
      }, 5000); 

      return () => clearTimeout(hideTimeout);
    }
  }, [allPreviousCompleted]);

  return (
    <div className="location5-container">
      <div className="full-screen-image">
        <img
          src="/images/final.png"
          alt="Финальная картинка"
          className="final-image"
        />

        {showText && (
          <div className={`centered-text-overlay ${animateOut ? 'fade-out' : ''}`}>
            <div className="final-screen">
          <h1 className="title">Праздник удался!</h1>
          <p className="description">
          Вы прошли все испытания вместе с друзьями!
          <br />
          Каждая трудность стала шагом к настоящему веселью.
          <br />
          Спасибо, что помогли всем собраться за одним столом!
          </p>
        </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Location5;