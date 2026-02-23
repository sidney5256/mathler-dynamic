import React, { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import Board from './components/Board';
import Keyboard from './components/Keyboard';
import { getDailyPuzzle } from './utils/puzzles';
import './App.css';
import Login from './components/Login';

export default function App() {
  const { target, value } = getDailyPuzzle();
  const { guesses, feedbacks, status, submitGuess } = useGameState(target);
  const [current, setCurrent] = useState('');

  const handleKey = (k: string) => {
    if (k === 'DEL') setCurrent(current.slice(0, -1));
    else if (k === 'ENTER') {
      submitGuess(current);
      setCurrent('');
    }
    else if (current.length < 6) setCurrent(current + k);
  };


  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontFamily: 'sans-serif', }}>
      <Login />
      <h1>Mathler Dynamic</h1>
      <p>Find the expression that equals {value}</p>
      <Board guesses={guesses} feedbacks={feedbacks} />
      <p>{current}</p>
      <Keyboard onKey={handleKey} />
      <p>Status: {status}</p>
      {status === 'won' && <p>Congratulations! You've solved the puzzle.</p>}
      {status === 'lost' && <p>Out of guesses - try again tomorrow.</p>}
      {status !== 'playing' && (
        <button onClick={() => {
          localStorage.removeItem('mathler');
          window.location.reload();
        }}
        style={{ marginTop: '10px' }}
        >
          Reset Game
        </button>
      )}
    </div>
  );
}
