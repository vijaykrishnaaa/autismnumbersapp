import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentNumber, setCurrentNumber] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedOperation, setSelectedOperation] = useState('count');
  const [mathProblem, setMathProblem] = useState({ num1: 1, num2: 1, answer: 2, operation: '+' });
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [sequenceNumbers, setSequenceNumbers] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [orderType, setOrderType] = useState('ascending'); // 'ascending' or 'descending'

  // Audio pronunciation function
  const speakNumber = (number) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(number.toString());
      utterance.rate = 0.7; // Slower speech for better understanding
      utterance.pitch = 1.2; // Slightly higher pitch for friendliness
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Generate random math problems
  const generateMathProblem = (operation) => {
    let num1, num2, answer, op;
    
    if (operation === 'addition') {
      num1 = Math.floor(Math.random() * 5) + 1;
      num2 = Math.floor(Math.random() * 5) + 1;
      answer = num1 + num2;
      op = '+';
    } else if (operation === 'subtraction') {
      num1 = Math.floor(Math.random() * 5) + 5;
      num2 = Math.floor(Math.random() * num1) + 1;
      answer = num1 - num2;
      op = '-';
    } else if (operation === 'multiplication') {
      num1 = Math.floor(Math.random() * 4) + 1; // 1-4
      num2 = Math.floor(Math.random() * 4) + 1; // 1-4
      answer = num1 * num2;
      op = '×';
    } else if (operation === 'division') {
      // Create division problems that result in whole numbers
      const possibleAnswers = [1, 2, 3, 4, 5];
      answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
      num2 = Math.floor(Math.random() * 4) + 1; // 1-4
      num1 = answer * num2; // This ensures a whole number result
      op = '÷';
    }
    
    setMathProblem({ num1, num2, answer, operation: op });
    setUserAnswer('');
    setFeedback('');
  };

  // Generate sequence for ordering games
  const generateSequence = (type) => {
    let numbers = [];
    const startNum = Math.floor(Math.random() * 3) + 1; // Start from 1-3
    
    for (let i = 0; i < 5; i++) {
      numbers.push(startNum + i);
    }
    
    // Shuffle the array
    const shuffled = [...numbers].sort(() => Math.random() - 0.5);
    setSequenceNumbers(shuffled);
    setUserSequence([]);
    setOrderType(type);
  };

  // Handle number button clicks for counting
  const handleNumberClick = (number) => {
    setCurrentNumber(number);
    speakNumber(number); // Add audio pronunciation
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 1000);
  };

  // Handle math answer submission
  const handleMathSubmit = () => {
    if (parseInt(userAnswer) === mathProblem.answer) {
      setFeedback('Great job! 🎉 That\'s correct!');
      setScore(score + 1);
      setShowCelebration(true);
      setTimeout(() => {
        setShowCelebration(false);
        generateMathProblem(selectedOperation);
      }, 2000);
    } else {
      setFeedback('Try again! You can do it! 💪');
    }
  };

  // Handle sequence number selection
  const handleSequenceClick = (number) => {
    if (userSequence.includes(number)) return; // Already selected
    
    const newSequence = [...userSequence, number];
    setUserSequence(newSequence);
    speakNumber(number);
    
    // Check if sequence is complete
    if (newSequence.length === sequenceNumbers.length) {
      const correctSequence = orderType === 'ascending' 
        ? [...sequenceNumbers].sort((a, b) => a - b)
        : [...sequenceNumbers].sort((a, b) => b - a);
      
      const isCorrect = newSequence.every((num, index) => num === correctSequence[index]);
      
      if (isCorrect) {
        setFeedback('Perfect! You got the order right! 🌟');
        setScore(score + 1);
        setShowCelebration(true);
        setTimeout(() => {
          setShowCelebration(false);
          generateSequence(orderType);
        }, 2000);
      } else {
        setFeedback('Oops! Try again! 🔄');
        setTimeout(() => {
          setUserSequence([]);
          setFeedback('');
        }, 1500);
      }
    }
  };

  // Generate new problem when operation changes
  useEffect(() => {
    if (selectedOperation === 'addition' || selectedOperation === 'subtraction' || 
        selectedOperation === 'multiplication' || selectedOperation === 'division') {
      generateMathProblem(selectedOperation);
    } else if (selectedOperation === 'ascending' || selectedOperation === 'descending') {
      generateSequence(selectedOperation);
    }
  }, [selectedOperation]);

  // Render counting circles
  const renderCountingCircles = (count) => {
    return Array.from({ length: count }, (_, i) => (
      <div key={i} className="counting-circle">
        {i + 1}
      </div>
    ));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="main-title">🌟 Numbers Fun Zone 🌟</h1>
        <p className="subtitle">Let's learn numbers together!</p>
      </header>

      {showCelebration && (
        <div className="celebration">
          <div className="celebration-text">Awesome! 🎊✨🎊</div>
        </div>
      )}

      <div className="mode-selector">
        <button
          className={`mode-btn ${selectedOperation === 'count' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('count')}
        >
          🔢 Count Numbers
        </button>
        <button
          className={`mode-btn ${selectedOperation === 'addition' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('addition')}
        >
          ➕ Addition Fun
        </button>
        <button
          className={`mode-btn ${selectedOperation === 'subtraction' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('subtraction')}
        >
          ➖ Subtraction Fun
        </button>
        <button
          className={`mode-btn ${selectedOperation === 'multiplication' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('multiplication')}
        >
          ✖️ Multiplication Fun
        </button>
        <button
          className={`mode-btn ${selectedOperation === 'division' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('division')}
        >
          ➗ Division Fun
        </button>
        <button
          className={`mode-btn ${selectedOperation === 'ascending' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('ascending')}
        >
          📈 Ascending Order
        </button>
        <button
          className={`mode-btn ${selectedOperation === 'descending' ? 'active' : ''}`}
          onClick={() => setSelectedOperation('descending')}
        >
          📉 Descending Order
        </button>
      </div>

      <div className="main-content">
        {selectedOperation === 'count' && (
          <div className="counting-section">
            <h2>Click a number to hear it and see circles!</h2>
            <div className="number-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(number => (
                <button
                  key={number}
                  className="number-btn"
                  onClick={() => handleNumberClick(number)}
                >
                  {number}
                </button>
              ))}
            </div>
            
            <div className="display-area">
              <h3>Number: {currentNumber}</h3>
              <div className="audio-hint">🔊 Click any number to hear it!</div>
              <div className="circles-container">
                {renderCountingCircles(currentNumber)}
              </div>
            </div>
          </div>
        )}

        {(selectedOperation === 'ascending' || selectedOperation === 'descending') && (
          <div className="ordering-section">
            <div className="score-display">Score: {score} 🏆</div>
            
            <div className="ordering-instructions">
              <h2>
                {orderType === 'ascending' 
                  ? 'Put numbers in order from smallest to biggest!' 
                  : 'Put numbers in order from biggest to smallest!'}
              </h2>
              <p>Click the numbers in the correct order:</p>
            </div>

            <div className="sequence-container">
              <div className="available-numbers">
                <h3>Available Numbers:</h3>
                <div className="sequence-grid">
                  {sequenceNumbers.map(number => (
                    <button
                      key={number}
                      className={`sequence-btn ${userSequence.includes(number) ? 'selected' : ''}`}
                      onClick={() => handleSequenceClick(number)}
                      disabled={userSequence.includes(number)}
                    >
                      {number}
                    </button>
                  ))}
                </div>
              </div>

              <div className="user-sequence">
                <h3>Your Order:</h3>
                <div className="selected-sequence">
                  {userSequence.map((number, index) => (
                    <div key={index} className="selected-number">
                      {number}
                    </div>
                  ))}
                  {userSequence.length < sequenceNumbers.length && (
                    <div className="next-position">?</div>
                  )}
                </div>
              </div>
            </div>

            {feedback && (
              <div className={`feedback ${feedback.includes('Perfect') ? 'correct' : 'try-again'}`}>
                {feedback}
              </div>
            )}
          </div>
        )}

        {(selectedOperation === 'addition' || selectedOperation === 'subtraction' || 
          selectedOperation === 'multiplication' || selectedOperation === 'division') && (
          <div className="math-section">
            <div className="score-display">Score: {score} 🏆</div>
            
            <div className="math-problem">
              <h2>Solve this problem:</h2>
              <div className="problem-display">
                <span className="number">{mathProblem.num1}</span>
                <span className="operation">{mathProblem.operation}</span>
                <span className="number">{mathProblem.num2}</span>
                <span className="equals">=</span>
                <span className="question">?</span>
              </div>
            </div>

            <div className="visual-help">
              <div className="visual-group">
                <p>First number:</p>
                <div className="circles-container">
                  {renderCountingCircles(mathProblem.num1)}
                </div>
              </div>
              
              {selectedOperation === 'addition' && (
                <div className="visual-group">
                  <p>Add these:</p>
                  <div className="circles-container">
                    {renderCountingCircles(mathProblem.num2)}
                  </div>
                </div>
              )}
              
              {selectedOperation === 'subtraction' && (
                <div className="visual-group">
                  <p>Take away {mathProblem.num2} circles:</p>
                  <div className="circles-container">
                    {Array.from({ length: mathProblem.num2 }, (_, i) => (
                      <div key={i} className="counting-circle crossed-out">
                        ❌
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedOperation === 'multiplication' && (
                <div className="visual-group">
                  <p>Make {mathProblem.num2} groups of {mathProblem.num1}:</p>
                  <div className="multiplication-visual">
                    {Array.from({ length: mathProblem.num2 }, (_, groupIndex) => (
                      <div key={groupIndex} className="multiplication-group">
                        <div className="group-label">Group {groupIndex + 1}:</div>
                        <div className="circles-container">
                          {renderCountingCircles(mathProblem.num1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedOperation === 'division' && (
                <div className="visual-group">
                  <p>Split {mathProblem.num1} circles into {mathProblem.num2} equal groups:</p>
                  <div className="division-visual">
                    {Array.from({ length: mathProblem.num2 }, (_, groupIndex) => (
                      <div key={groupIndex} className="division-group">
                        <div className="group-label">Group {groupIndex + 1}:</div>
                        <div className="circles-container">
                          {renderCountingCircles(mathProblem.answer)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="answer-section">
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Your answer"
                className="answer-input"
              />
              <button onClick={handleMathSubmit} className="submit-btn">
                Check Answer! ✨
              </button>
            </div>

            {feedback && (
              <div className={`feedback ${feedback.includes('Great') ? 'correct' : 'try-again'}`}>
                {feedback}
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="app-footer">
        <p>Nothing is impossible 💪</p>
      </footer>
    </div>
  );
}

export default App;