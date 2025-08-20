import React, { useState } from 'react';
import './NpcDialog.css';

const NpcQuizDialog = ({ onClose, onCorrect }) => {
  const [selected, setSelected] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const correctAnswer = 'Paris';

  const handleSubmit = () => {
    setSubmitted(true);
    if (selected === correctAnswer) {
      setIsCorrect(true);
      onCorrect(); // Grant coupon
    }
  };

  const options = ['Berlin', 'Madrid', 'Paris', 'Rome'];

  return (
    <div className="dialog-box">
      {!submitted ? (
        <>
          <p>🧠 Quiz Time! What’s the capital of France?</p>
          <div className="mcq-options">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => setSelected(option)}
                className={`option-button ${selected === option ? 'selected' : ''}`}
              >
                {option}
              </button>
            ))}
          </div>
          <button onClick={handleSubmit} disabled={!selected}>Submit</button>
          <button onClick={onClose}>Cancel</button>
        </>
      ) : isCorrect ? (
        <>
          <p>🎉 Correct! Here’s your coupon: <strong>SAVE20</strong></p>
          <button onClick={onClose}>Thanks!</button>
        </>
      ) : (
        <>
          <p>❌ Oops! That’s not correct. Try again next time.</p>
          <button onClick={onClose}>Close</button>
        </>
      )}
    </div>
  );
};

export default NpcQuizDialog;
