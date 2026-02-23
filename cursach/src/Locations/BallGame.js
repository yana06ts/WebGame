import React, { useState, useEffect, useRef } from 'react';
import './styleBallGame.css';
import { Howl } from 'howler'; 

const BallGame = ({ onComplete }) => {
  const [ballsCaught, setBallsCaught] = useState(0);
  const [ballPositions, setBallPositions] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const pondRef = useRef(null);
  const intervalRefs = useRef([]);

  const ballImages = [
    '/images/ball1.png',
    '/images/ball2.png',
    '/images/ball3.png',
    '/images/ball4.png',
  ];

  const popSound = useRef(
    new Howl({
      src: ['/sounds/balloon-pop.mp3'], 
      html5: true, 
    })
  );

  useEffect(() => {
    const initializeBalls = () => {
      if (!pondRef.current) return [];

      const rect = pondRef.current.getBoundingClientRect();
      const positions = [];

      for (let i = 0; i < 8; i++) {
        const x = Math.random() * (rect.width - 200);
        const y = Math.random() * (rect.height - 200);
        positions.push({ x, y, caught: false });
      }

      return positions;
    };

    setBallPositions(initializeBalls());
  }, []);

  useEffect(() => {
    if (!pondRef.current || ballPositions.length === 0) return;

    const rect = pondRef.current.getBoundingClientRect();

    ballPositions.forEach((_, index) => {
      const moveBall = () => {
        setBallPositions((prev) => {
          const updated = [...prev];
          if (!updated[index].caught) {
            updated[index] = {
              ...updated[index],
              x: Math.random() * (rect.width - 200),
              y: Math.random() * (rect.height - 200),
            };
          }
          return updated;
        });
      };

      const interval = setInterval(moveBall, 700);
      intervalRefs.current.push(interval);
    });

    return () => {
      intervalRefs.current.forEach(clearInterval);
    };
  }, [ballPositions]);

  const handleCatch = (index) => {
    if (!gameOver) {
      popSound.current.play();

      setBallsCaught((prev) => prev + 1);
      setBallPositions((prev) =>
        prev.map((ball, i) =>
          i === index ? { ...ball, caught: true } : ball
        )
      );

      if (ballsCaught + 1 === 8) {
        setGameOver(true);
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    }
  };

  return (
    <div className="game-container">
      <div className="pond-wrapper" ref={pondRef}>
        <img src="/images/pond.png" alt="Pond" className="pond-background" />
        {ballPositions.map((position, index) => (
          <div
            key={index}
            className="ball"
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              opacity: position.caught ? 0 : 1,
              pointerEvents: position.caught ? "none" : "auto",
            }}
            onClick={() => handleCatch(index)}
          >
            <img src={ballImages[index % 4]} alt={`Шарик ${index + 1}`} />
          </div>
        ))}
      </div>

      <div className="score">Поймано шаров: {ballsCaught}/8</div>

      {gameOver && (
        <div className="game-over-message">
          Все шарики пойманы!
        </div>
      )}
    </div>
  );
};

export default BallGame;