import React, { useState, useEffect } from 'react';
import './styleCakeGame.css';

const CakeGame = ({ onComplete }) => {
  const [shape, setShape] = useState(null);
  const [color, setColor] = useState(null);
  const [topping, setTopping] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (shape && color && topping) {
      setCurrentImage(`/images/cake-${shape}-${color}-${topping}.png`);
    } else if (shape && color) {
      setCurrentImage(`/images/cake-${shape}-${color}.png`);
    } else if (shape) {
      setCurrentImage(`/images/cake-${shape}.png`);
    } else {
      setCurrentImage(null);
    }
  }, [shape, color, topping]);

  const [currentImage, setCurrentImage] = useState(null);

  const handleShapeClick = (selectedShape) => {
    setShape(selectedShape);
    setErrorMessage(null);
  };

  const handleColorClick = (selectedColor) => {
    setColor(selectedColor);
    setErrorMessage(null);
  };

  const handleToppingClick = (selectedTopping) => {
    setTopping(selectedTopping);
    setErrorMessage(null);
  };

  const handleCheck = () => {
    if (!shape || !color || !topping) {
      setErrorMessage('Выберите все параметры!');
      return;
    }

    const isCorrect = 
      shape === 'circle' && 
      color === 'pink' && 
      topping === 'white';

    if (isCorrect) {
      setSuccess(true);
      setTimeout(() => {
        onComplete();
      }, 2000);
    } else {
      setErrorMessage('Торт собран неправильно! Попробуй ещё раз.');
    }
  };

  return (
    <div className="cake-game-container">
      <img src="/images/fon-mouse.png" alt="Фон" className="cake-background-image" />

      <h1 className="cake-title">Собери такой же торт!</h1>

      <div className="cake-main-content">
        <div className="cake-options-column">
          <div className="cake-options">
            <h2 className="cake-column-title">Форма:</h2>
            {['square', 'circle', 'triangle'].map((btn) => (
              <button
                key={btn}
                className={`cake-option-button ${shape === btn ? 'active' : ''}`}
                onClick={() => handleShapeClick(btn)}
              >
                <img 
                  src={`/images/shape-${btn}.png`} 
                  alt={btn} 
                  className="cake-option-image"
                />
                <span>{btn === 'circle' ? 'Круг' : btn === 'square' ? 'Квадрат' : 'Треугольник'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="cake-options-column">
          <div className="cake-options">
            <h2 className="cake-column-title">Цвет:</h2>
            {['blue', 'pink', 'green'].map((btn) => (
              <button
                key={btn}
                className={`cake-option-button ${color === btn ? 'active' : ''}`}
                onClick={() => handleColorClick(btn)}
                disabled={!shape}
              >
                <img 
                  src={`/images/color-${btn}.png`} 
                  alt={btn} 
                  className="cake-option-image"
                />
                <span>{btn === 'pink' ? 'Розовый' : btn === 'blue' ? 'Голубой' : 'Зелёный'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="cake-options-column">
          <div className="cake-options">
            <h2 className="cake-column-title">Посыпка:</h2>
            {['white', 'colorful', 'flowers'].map((btn) => (
              <button
                key={btn}
                className={`cake-option-button ${topping === btn ? 'active' : ''}`}
                onClick={() => handleToppingClick(btn)}
                disabled={!shape || !color}
              >
                <img 
                  src={`/images/topping-${btn}.png`} 
                  alt={btn} 
                  className="cake-option-image"
                />
                <span>{btn === 'white' ? 'Белая' : btn === 'colorful' ? 'Разноцветная' : 'Цветы'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="cake-example-column">
          <div className="cake-example">
            <h2 className="cake-column-title">Образец:</h2>
            <img 
              src="/images/cakeFinal.png" 
              alt="Эталонный торт" 
              className="cake-example-image" 
            />
          </div>
        </div>

        <div className="cake-user-column">
          <div className="cake-user">
            <h2 className="cake-column-title">Твой торт:</h2>
            <div className="cake-preview">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt="Торт"
                  className="cake-user-image"
                />
              ) : (
                <div className="cake-no-cake">Выберите параметры</div>
              )}
            </div>
            
            <button 
              className="cake-check-button"
              onClick={handleCheck}
              disabled={!shape || !color || !topping || success}
            >
              Проверить торт
            </button>
            
            {errorMessage && (
              <div className="cake-error-message">
                {errorMessage}
              </div>
            )}

            {success && (
              <div className="cake-success-message">
                Торт сделан правильно!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CakeGame;