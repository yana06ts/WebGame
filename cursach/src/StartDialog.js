import React, { useState } from 'react';
import './styleStartDialog.css';

const dialogSteps = [
  "Привет, друг! Я — Пинчик, и сегодня я спешу на самый весёлый день рождения в году — к моему лучшему другу, кролику Робину!",
  "Но просто так идти на праздник — это не для меня. Ведь настоящий ёжик всегда берёт друзей с собой!",
  "Ты со мной? Тогда вперёд — нас ждут приключения и дружный путь к кролику Робину!",
];
const StartDialog = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const isLastStep = currentStep === dialogSteps.length - 1;

  const nextStep = () => {
    if (!isLastStep) {
      setCurrentStep(currentStep + 1);
    } else if (typeof onComplete === 'function') {
      onComplete();
    }
  };
  return (
    <div className="start-screen">
      <img src="/images/fon-hedgehog.png" alt="Фон" className="background-image" />
      <img  src="/images/hedgehog.png" alt="Ёж" className="hedgehog" />
      <div className="hedgehog-name">Ёжик Пинчик</div>
      <div className="dialog-box-start">
        <p>{dialogSteps[currentStep]}</p>
        {isLastStep ? (
          <button 
            className="start-button-dialog" 
            onClick={nextStep}>
            Начать
          </button>
        ) : (
          <img src="/images/arrow-right.png" alt="Next" className="next-arrow"  onClick={nextStep} />
        )}
      </div>
    </div>
  );
};
export default React.memo(StartDialog);