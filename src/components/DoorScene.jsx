import React, { useState, useEffect } from 'react';
import '../door.css';

export default function DoorScene({ opened, onOpen }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (opened) {
      // After the slide animation (1.5s) plus fade (0.5s), hide the door completely
      const timer = setTimeout(() => {
        setHidden(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [opened]);

  if (hidden) return null;

  return (
    <div className={`css-door-wrapper ${opened ? 'opened' : ''}`} onClick={onOpen}>
      
      {/* Left Paper Flap */}
      <div className={`css-door-panel css-door-left ${opened ? 'flip-left' : ''}`}>
        <div className="door-content-single">
          <div className="door-title-large">
            M.A. Muhammad<br/>Riswan
          </div>
        </div>
      </div>

      {/* Right Paper Flap */}
      <div className={`css-door-panel css-door-right ${opened ? 'flip-right' : ''}`}>
        <div className="door-content-single">
          <div className="door-title-large">
            Fathima<br/>Ashraf
          </div>
        </div>
      </div>

      {/* Centered Heart */}
      {!opened && (
        <div className="door-center-heart">
          ♥
        </div>
      )}

      {/* Centered Date Badge */}
      {!opened && (
        <div className="door-date-badge">
          16 AUGUST 2026
        </div>
      )}

      {/* Centered Tap Prompt */}
      {!opened && (
        <div className="door-tap-prompt" style={{ position: 'absolute', bottom: '80px', left: '50%', transform: 'translateX(-50%)', zIndex: 20 }}>
          ✨ TAP TO OPEN ✨
        </div>
      )}

    </div>
  );
}
