
import React, { useState } from 'react';
import './styleLocation3.css';
import CakeGame from './CakeGame'; 

const Location3 = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showGame, setShowGame] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  const dialogSteps = [
    "Смотри, какой красивый торт на картинке! Я хочу испечь точно такой же — но мне нужна помощь.",
    "Надо повторить каждый шаг: сначала выбрать такую же форму, посыпку и цвет.",
    "Посмотри внимательно и нажми на правильную кнопку — давай вместе соберём торт мечты!"
  ];

  const finalMessage = "Спасибо большое за помощь!";

  const nextStep = () => {
    if (currentStep < dialogSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowGame(true);
    }
  };

  const handleGameComplete = () => {
    setGameCompleted(true);
    setShowGame(false);
  };

  return (
    <div className="start-screen3">
      {(!showGame || gameCompleted) && (
        <>
          <img src="/images/fon-mouse.png" alt="Фон" className="background-image3" />
          <img src="/images/mouse.png" alt="Мышка" className="mouse" />
          <div className="mouse-name">
            Мышка Тоти
          </div>
        </>
      )}

      {!showGame && !gameCompleted && (
        <div className="dialog-box-log3">
          <p>{dialogSteps[currentStep]}</p>
          <div>
            {currentStep < dialogSteps.length - 1 ? (
              <img
                src="/images/arrow-right.png"
                alt="Next"
                className="next-arrow"
                onClick={nextStep}
              />
            ) : (
              <button type="button" className="start-button3" onClick={nextStep}>
                Начать
              </button>
            )}
          </div>
        </div>
      )}

      {showGame && <CakeGame onComplete={handleGameComplete} />}

      {gameCompleted && (
        <div className="dialog-box-log3">
          <p>{finalMessage}</p>
          <button type="button" className="start-button3" onClick={onComplete}>
            Удачи!
          </button>
        </div>
      )}
    </div>
  );
};

export default Location3;