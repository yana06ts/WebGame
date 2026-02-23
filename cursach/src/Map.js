import React from 'react';
import { Link } from 'react-router-dom';

const Map = ({ completedLocations }) => {
  const isLocationClickable = (location) => {
    return completedLocations?.[location] ? false : true;
  };

  const allPreviousCompleted = () =>
    completedLocations.location1 &&
    completedLocations.location2 &&
    completedLocations.location3 &&
    completedLocations.location4;

  const handleLocation5Click = (e) => {
    if (!allPreviousCompleted()) {
      e.preventDefault(); 
      alert('Выполните все предыдущие задания перед тем, как перейти к финальному этапу!');
    }
  };

  return (
    <div className="map-container">
      <img src="/images/map.png" alt="Карта" className="map" />

      <div className="locations">
        {isLocationClickable('location1') ? (
          <Link to="/location1">
            <img
              src="/images/location1.png"
              alt="Локация 1"
              className="location location1"
              style={{
                position: 'absolute',
                top: '40%',
                left: '18%',
                width: '13%',
                height: 'auto',
              }}
            />
          </Link>
        ) : (
          <img
            src="/images/location1_completed.png"
            alt="Локация 1 (завершена)"
            className="location location1"
            style={{
              position: 'absolute',
              top: '40%',
              left: '18%',
              width: '13%',
              height: 'auto',
              pointerEvents: 'none',
              cursor: 'default',
            }}
          />
        )}

        {isLocationClickable('location2') ? (
          <Link to="/location2">
            <img
              src="/images/location2.png"
              alt="Локация 2"
              className="location location2"
              style={{
                position: 'absolute',
                top: '10%',
                left: '18%',
                width: '15%',
                height: 'auto',
              }}
            />
          </Link>
        ) : (
          <img
            src="/images/location2_completed.png"
            alt="Локация 2 (завершена)"
            className="location location2"
            style={{
              position: 'absolute',
              top: '10%',
              left: '18%',
              width: '15%',
              height: 'auto',
              pointerEvents: 'none',
              cursor: 'default',
            }}
          />
        )}

        {isLocationClickable('location3') ? (
          <Link to="/location3">
            <img
              src="/images/location3.png"
              alt="Локация 3"
              className="location location3"
              style={{
                position: 'absolute',
                top: '75%',
                left: '18%',
                width: '15%',
                height: 'auto',
              }}
            />
          </Link>
        ) : (
          <img
            src="/images/location3_completed.png"
            alt="Локация 3 (завершена)"
            className="location location3"
            style={{
              position: 'absolute',
              top: '75%',
              left: '18%',
              width: '15%',
              height: 'auto',
              pointerEvents: 'none',
              cursor: 'default',
            }}
          />
        )}

        {isLocationClickable('location4') ? (
          <Link to="/location4">
            <img
              src="/images/location4.png"
              alt="Локация 4"
              className="location location4"
              style={{
                position: 'absolute',
                top: '70%',
                left: '69%',
                width: '11%',
                height: 'auto',
              }}
            />
          </Link>
        ) : (
          <img
            src="/images/location4_completed.png"
            alt="Локация 4 (завершена)"
            className="location location4"
            style={{
              position: 'absolute',
              top: '70%',
              left: '69%',
              width: '11%',
              height: 'auto',
              pointerEvents: 'none',
              cursor: 'default',
            }}
          />
        )}

        {!allPreviousCompleted() ? (
          <div
            onClick={handleLocation5Click}
            style={{
              position: 'absolute',
              top: '5%',
              left: '70%',
              width: '13%',
              height: 'auto',
              cursor: 'not-allowed',
              pointerEvents: 'auto',
            }}
            role="button"
            tabIndex={0}
            aria-label="Локация недоступна"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleLocation5Click(e);
              }
            }}
          >
            <img
              src="/images/location5_locked.png"
              alt="Локация 5 (заблокирована)"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        ) : (
          <Link to="/location5">
            <img
              src="/images/location5.png"
              alt="Локация 5"
              className="location location5"
              style={{
                position: 'absolute',
                top: '5%',
                left: '70%',
                width: '13%',
                height: 'auto',
              }}
            />
          </Link>
        )}
      </div>
    </div>
  );
};

export default Map;