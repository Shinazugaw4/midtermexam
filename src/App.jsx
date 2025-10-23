import React, { useEffect, useState, useCallback } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
      aria-label="display"
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

const MESSAGES = {
  '1': 'Being On Time',
  '2': 'Making An Effort',
  '3': 'Being High Energy',
  '4': 'Having A Positive Attitude',
  '5': 'Being Passionate',
  '6': 'Using Good Body Language',
  '7': 'Being Coachable',
  '8': 'Doing A Little Extra',
  '9': 'Being Prepared',
  '0': 'Having A Strong Work Ethic',
  'NAME': 'NASH GUTIERREZ',
  'SUBJ': 'C-PCIT9'
};

export default function App() {
  const [display, setDisplay] = useState('10 Things That Require Zero Talent');

  const showForKey = useCallback((key) => {
    if (!key) return;
    const k = key.toString().toUpperCase();
    if (MESSAGES[k]) {
      setDisplay(MESSAGES[k]);
    }
  }, []);

  useEffect(() => {
    function onKey(e) {
      // Map numeric keys and special NAME/SUBJ when pressing letters
      const key = e.key;
      // If user presses name letters (n or name) or subject letters (s), we want NAME/SUBJ only when exact words typed aren't possible via single key.
      // We'll support pressing 'n' for NAME and 's' for SUBJ as convenience.
      if (/^[0-9]$/.test(key)) {
        showForKey(key);
      } else if (key.toLowerCase() === 'n') {
        showForKey('NAME');
      } else if (key.toLowerCase() === 's') {
        showForKey('SUBJ');
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showForKey]);

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">NASH GUTIERREZ - IT3B</h1>
        <Display value={display} />
        <div className="buttons">
          <Button label="7" onClick={() => showForKey('7')} />
          <Button label="8" onClick={() => showForKey('8')} />
          <Button label="9" onClick={() => showForKey('9')} />

          <Button label="4" onClick={() => showForKey('4')} />
          <Button label="5" onClick={() => showForKey('5')} />
          <Button label="6" onClick={() => showForKey('6')} />

          <Button label="1" onClick={() => showForKey('1')} />
          <Button label="2" onClick={() => showForKey('2')} />
          <Button label="3" onClick={() => showForKey('3')} />

          <Button label="NAME" onClick={() => showForKey('NAME')} />
          <Button label="0" onClick={() => showForKey('0')} />
          <Button label="SUBJ" onClick={() => showForKey('SUBJ')} />
        </div>
        <p className="hint"></p>
      </div>
    </div>
  );
}