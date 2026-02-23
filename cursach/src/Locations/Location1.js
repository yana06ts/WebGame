
import React, { useState } from 'react';
import './styleLocation1.css';
import MazeGame from './MazeGame';

const Location1 = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showMaze, setShowMaze] = useState(false);
  const [mazeCompleted, setMazeCompleted] = useState(false);
  const dialogSteps = [
    "Ой-ой-ой... Я так старался, но все гирлянды порвались! Как теперь украшать место для праздника?",
    "Помоги мне, пожалуйста, выбрать целую гирлянду.",
    "Посмотри внимательно: начерти путь по линии, которая идёт от начала до конца без обрыва. Тогда мы спасём украшение!",
  ];
  const finalMessage = "Спасибо за помощь! Увидимся на празднике у кролика!";
  const nextStep = () => {
    if (currentStep < dialogSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowMaze(true);
    }
  };

  const handleMazeComplete = () => {
    setMazeCompleted(true);
    setShowMaze(false);
  };

  return (
    <div className="start-screen1">
      {(!showMaze || mazeCompleted) && (
        <>
          <img src="/images/fon-squirrel.png" alt="Фон" className="background-image1" />
          <img src="/images/squirrel.png" alt="Белка" className="squirrel" />
            <div className="squirrel-name">
            Бельчонок Тимошка
          </div>
        </>
      )}

      {!showMaze && !mazeCompleted && (
        <div className="dialog-box-log1">
          <p>{dialogSteps[currentStep]}</p>
          <div>
            {currentStep < dialogSteps.length - 1 ? (
              <img src="/images/arrow-right.png" alt="Next" className="next-arrow" onClick={nextStep} />
            ) : (
              <button type="button" className="start-button1" onClick={nextStep}>
                Начать
              </button>
            )}
          </div>
        </div>
      )}

      {showMaze && <MazeGame onComplete={handleMazeComplete} />}

      {mazeCompleted && (
        <div className="dialog-box-log1">
          <p>{finalMessage}</p>
          <button type="button" className="start-button1" onClick={onComplete}>
            Удачи!
          </button>
        </div>
      )}
    </div>
  );
};

export default Location1;