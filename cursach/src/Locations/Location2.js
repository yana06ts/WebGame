import React, { useState } from 'react';
import './styleLocation2.css';
import BallGame from './BallGame'; 


const Location2 = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showGame, setShowGame] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  const dialogSteps = [
    "О нет, мои шарики улетают!",
    "Пожалуйста, помоги мне их поймать, это был подарок для кролика Робина!",
    "Я не могу справиться один, мне очень нужна твоя помощь!",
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
    <div className="start-screen2">
      {(!showGame || gameCompleted) && (
        <>
          <img src="/images/fon-duck.png" alt="Фон" className="background-image2" />
          <img src="/images/duck.png" alt="Утка" className="duck" />
          <div className="duck-name">
            Утёнок Бэби
          </div>
        </>
      )}

      {!showGame && !gameCompleted && (
        <div className="dialog-box-log2">
          <p>{dialogSteps[currentStep]}</p>

          <div>
            {currentStep < dialogSteps.length - 1 ? (
              <img src="/images/arrow-right.png"  alt="Next" className="next-arrow" onClick={nextStep}
              />
            ) : (
              <button type="button" className="start-button2" onClick={nextStep}>
                Начать
              </button>
            )}
          </div>
        </div>
      )}

      {showGame && <BallGame onComplete={handleGameComplete} />}

      {gameCompleted && (
        <div className="dialog-box-log2">
          <p>{finalMessage}</p>
          <button type="button" className="start-button2" onClick={onComplete}>
            Удачи!
          </button>
        </div>
      )}
    </div>
  );
};

export default Location2;