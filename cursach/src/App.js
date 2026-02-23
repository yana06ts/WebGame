import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import { Howl } from 'howler';

import Map from './Map';
import StartDialog from './StartDialog';
import Start from './start';
import Location1 from './Locations/Location1';
import Location2 from './Locations/Location2';
import Location3 from './Locations/Location3';
import Location4 from './Locations/Location4';
import Location5 from './Locations/Location5';

const AppContent = () => {
  const [completedLocations, setCompletedLocations] = useState({
    location1: false,
    location2: false,
    location3: false,
    location4: false,
    location5: false,
  });

  const navigate = useNavigate();
  const location = useLocation();
  const musicPath = process.env.PUBLIC_URL + '/sounds/music-fon.mp3';
  const backgroundMusicRef = React.useRef(null);

  useEffect(() => {
    if (!backgroundMusicRef.current) {
      backgroundMusicRef.current = new Howl({
        src: [musicPath],
        loop: true,
        volume: 0.4,
        onplayerror: () => {
          console.error("Не удалось воспроизвести фоновую музыку");
        }
      });
    }

    const backgroundMusic = backgroundMusicRef.current;

    if (location.pathname !== '/location4') {
      const playMusic = async () => {
        try {
          if (backgroundMusic.state() === 'unloaded') {
            await new Promise((resolve) => {
              backgroundMusic.once('load', resolve);
            });
          }

          if (backgroundMusic.playing()) return;

          backgroundMusic.play();
        } catch (e) {
          console.error("Ошибка при воспроизведении музыки:", e);
        }
      };

      playMusic();

      const handleFirstInteraction = () => {
        playMusic();
        document.removeEventListener('click', handleFirstInteraction);
      };

      document.addEventListener('click', handleFirstInteraction);

      return () => {
        document.removeEventListener('click', handleFirstInteraction);
      };
    } else {
      if (backgroundMusic.playing()) {
        backgroundMusic.stop();
      }
    }

    return () => {
      if (backgroundMusic && backgroundMusic.playing()) {
        backgroundMusic.stop();
      }
    };
  }, [location.pathname, musicPath]);

  const completeLocation = (locationKey) => {
    setCompletedLocations((prev) => ({
      ...prev,
      [locationKey]: true,
    }));
    navigate('/map');
  };

  return (
    <Routes>
      <Route path="/" element={<Start onStart={() => navigate('/dialog')} />} />
      <Route path="/dialog" element={<StartDialog onComplete={() => navigate('/map')} />} />
      <Route path="/map" element={<Map completedLocations={completedLocations} />} />
      <Route path="/location1" element={<Location1 onComplete={() => completeLocation('location1')} />} />
      <Route path="/location2" element={<Location2 onComplete={() => completeLocation('location2')} />} />
      <Route path="/location3" element={<Location3 onComplete={() => completeLocation('location3')} />} />
      <Route path="/location4" element={<Location4 onComplete={() => completeLocation('location4')} />} />
      <Route path="/location5" element={<Location5 completedLocations={completedLocations} />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;