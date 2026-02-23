import React, { useState, useEffect, useCallback, useRef } from 'react';
import './styleMusicGame.css';
import { Howl } from 'howler';

const buttonImages = [
  '/images/button1.png',
  '/images/button2.png',
  '/images/button3.png',
  '/images/button4.png',
  '/images/button5.png',
  '/images/button6.png',
];

const soundFiles = [
  '/sounds/note1.mp3',
  '/sounds/note2.mp3',
  '/sounds/note3.mp3',
  '/sounds/note4.mp3',
  '/sounds/note5.mp3',
  '/sounds/note6.mp3',
];

const sounds = soundFiles.map((file) =>
  new Howl({
    src: [file],
    html5: true,
  })
);

const sequences = [
  [0, 1, 2],        
  [3, 2, 1, 0],    
  [5, 4, 3, 2, 1],  
];

const buttonPositions = [
  { top: '20%', left: '30%' },
  { top: '30%', left: '70%' },
  { top: '60%', left: '30%' },
  { top: '70%', left: '75%' },
  { top: '40%', left: '50%' },
  { top: '80%', left: '45%' },
];



const MusicGame = ({ onComplete }) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [activeButton, setActiveButton] = useState(null);
  const [userSequence, setUserSequence] = useState([]);
  const [isPlayingSequence, setIsPlayingSequence] = useState(true);
  const [message, setMessage] = useState('Слушайте последовательность...');

  const timeoutIdsRef = useRef([]);
  const audioInitialized = useRef(false); 

  const clearAllTimeouts = () => {
    timeoutIdsRef.current.forEach(clearTimeout);
    timeoutIdsRef.current = [];
  };

  const initAudioContext = () => {
    if (!audioInitialized.current) {
      sounds[0].play(); 
      sounds[0].pause();
      sounds[0].seek(0);
      audioInitialized.current = true;
    }
  };

  const playNote = useCallback((noteIndex, forceInterrupt = true) => {
    if (forceInterrupt && activeButton !== null) {
      sounds.forEach((sound) => sound.stop());
    }

    sounds[noteIndex].play();

    setActiveButton(noteIndex);
    const timer = setTimeout(() => {
      setActiveButton(null);
    }, 500);

    timeoutIdsRef.current.push(timer);
  }, []);

  const playSequence = useCallback(() => {
    clearAllTimeouts();
    setIsPlayingSequence(true);
    setMessage('Слушайте последовательность...');

    const sequence = sequences[currentRound];
    let timeouts = [];

    sequence.forEach((noteIndex, i) => {
      const timeout = setTimeout(() => {
        playNote(noteIndex, false);
      }, i * 800);
      timeouts.push(timeout);
    });

    timeoutIdsRef.current = [...timeoutIdsRef.current, ...timeouts];

    const endTimeout = setTimeout(() => {
      setIsPlayingSequence(false);
      setMessage('Повторите последовательность!');
      setUserSequence([]);
    }, sequence.length * 800 + 500);

    timeoutIdsRef.current.push(endTimeout);
  }, [currentRound, playNote]);

  useEffect(() => {
    playSequence();
  }, [playSequence]);

  const handleButtonClick = useCallback(
    (buttonIndex) => {
      initAudioContext();

      if (isPlayingSequence) return;

      playNote(buttonIndex);

      const newUserSequence = [...userSequence, buttonIndex];
      setUserSequence(newUserSequence);

      const currentSequence = sequences[currentRound];
      const sequenceToCheck = currentSequence.slice(0, newUserSequence.length);

      if (JSON.stringify(newUserSequence) !== JSON.stringify(sequenceToCheck)) {
        setMessage('Неверно! Попробуйте снова.');
        const retryTimeout = setTimeout(() => {
          playSequence();
        }, 1500);
        timeoutIdsRef.current.push(retryTimeout);
        return;
      }

      if (newUserSequence.length === currentSequence.length) {
        if (currentRound === sequences.length - 1) {
          setMessage('Поздравляем! Вы победили!');
          const completeTimeout = setTimeout(() => {
            onComplete();
          }, 2000);
          timeoutIdsRef.current.push(completeTimeout);
        } else {
          setMessage('Правильно! Переходим к следующему уровню.');
          const nextLevelTimeout = setTimeout(() => {
            setCurrentRound(currentRound + 1);
            playSequence();
          }, 1500);
          timeoutIdsRef.current.push(nextLevelTimeout);
        }
      }
    },
    [currentRound, isPlayingSequence, userSequence, playNote, playSequence, onComplete]
  );

  useEffect(() => {
    return () => {
      clearAllTimeouts();
      sounds.forEach((sound) => sound.stop());
    };
  }, []);

  return (
    <div className="music-game-container">
      <img src="/images/fon-woodpecker.png" alt="Фон" className="music-background-image" />
      <div className="music-message-box">{message}</div>
      <div className="music-buttons-wrapper">
        {buttonImages.map((imgSrc, index) => (
          <button
            key={index}
            className={`music-button ${activeButton === index ? 'active' : ''}`}
            onClick={() => handleButtonClick(index)}
            disabled={isPlayingSequence}
            style={{ 
              backgroundImage: `url(${imgSrc})`,
              position: 'absolute',
              ...buttonPositions[index]
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default MusicGame;