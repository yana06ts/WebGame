import React from 'react';
import './styleStart.css';

const Start = ({ onStart }) => {
  return (
    <div className="start-container">
      <img src="/images/start.png" alt="Start Screen" className="start-image" />
      <button className="start-button" onClick={onStart}>
        Начать игру
      </button>
    </div>
  );
};

export default Start;