import React, { useState } from 'react';
import './styleLocation4.css';
import MusicGame from './MusicGame';


const Location4 = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showGame, setShowGame] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  const dialogSteps = [
    "У меня совсем расстроился инструмент — дерево перестало играть настоящую музыку!",
    "Я уже не помню, в каком порядке должны звучать ноты… Всё перепуталось в голове!",
    "Помоги мне вернуть ритм, нажимая кнопки в правильном порядке — только так мы снова заставим дерево петь!",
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
    <div className="start-screen4">
      {(!showGame || gameCompleted) && (
        <>
          <img src="/images/fon-woodpecker.png" alt="Фон" className="background-image4" />
          <img src="/images/woodpecker.png" alt="Дятел" className="woodpecker" />
          <div className="woodpecker-name">
          Дятел Дэн
        </div>
        </>
      )}

      {!showGame && !gameCompleted && (
        <div className="dialog-box-log4">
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
              <button type="button" className="start-button4" onClick={nextStep}>
                Начать
              </button>
            )}
          </div>
        </div>
      )}

      {showGame && <MusicGame onComplete={handleGameComplete} />}

      {gameCompleted && (
        <div className="dialog-box-log4">
          <p>{finalMessage}</p>
          <button type="button" className="start-button4" onClick={onComplete}>
            Удачи!
          </button>
        </div>
      )}
    </div>
  );
};

export default Location4;