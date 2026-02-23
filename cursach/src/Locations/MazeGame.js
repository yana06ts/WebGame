import React, { useState, useEffect } from 'react';
import './styleMazeGame.css';

const MazeGame = ({ onComplete }) => {
  const [currentMaze, setCurrentMaze] = useState(1);
  const [showDoneImage, setShowDoneImage] = useState(false);
  const [showError, setShowError] = useState(false);

  const correctAnswers = ['B', 'C', 'B'];

  const mazeImages = [
    '/images/maze1.png',
    '/images/maze2.png',
    '/images/maze3.png'
  ];

  const mazeDoneImages = [
    '/images/maze1_done.png',
    '/images/maze2_done.png',
    '/images/maze3_done.png'
  ];

  useEffect(() => {
    if (showDoneImage) {
      const timer = setTimeout(() => {
        setShowDoneImage(false);
        if (currentMaze < 3) {
          setCurrentMaze(currentMaze + 1);
        } else {
          onComplete(); 
        }
      }, 1000); 

      return () => clearTimeout(timer);
    }
  }, [showDoneImage, currentMaze]);

  const handleAnswer = (selectedLetter) => {
    if (selectedLetter === correctAnswers[currentMaze - 1]) {
      setShowError(false);
      setShowDoneImage(true);
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="maze-container">
      {!showDoneImage ? (
        <img
          src={mazeImages[currentMaze - 1]}
          alt={`Лабиринт ${currentMaze}`}
          className="maze-image"
        />
      ) : (
        <img
          src={mazeDoneImages[currentMaze - 1]}
          alt={`Завершённый лабиринт ${currentMaze}`}
          className="maze-image"
        />
      )}

      {showError && <p className="maze-error-message">Выбор неправильный, попробуй заново!</p>}

      {!showDoneImage && (
        <div className="maze-letter-buttons">
          <button onClick={() => handleAnswer('A')}>A</button>
          <button onClick={() => handleAnswer('B')}>B</button>
          <button onClick={() => handleAnswer('C')}>C</button>
        </div>
      )}
    </div>
  );
};

export default MazeGame;