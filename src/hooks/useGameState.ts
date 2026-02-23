import { useEffect, useState } from 'react';
import { evaluate } from '../utils/evaluate';
import { getFeedback } from '../utils/feedback';

export function useGameState(target: string) {
    const saved = localStorage.getItem('mathler');
    const initial = saved ? JSON.parse(saved) : null;
    const [guesses, setGuesses] = useState<string[]>(initial?.guesses || []);
    const [feedbacks, setFeedbacks] = useState<('green' | 'yellow' | 'gray')[][]>(initial?.feedbacks || []);
    const [status, setStatus] = useState<'playing' | 'won' | 'lost'>(initial?.status || 'playing');

    useEffect(() => {
        localStorage.setItem('mathler', JSON.stringify({ guesses, feedbacks, status }));
    }, [guesses, feedbacks, status]);

    const submitGuess = (guess: string) => {
        if (status !== 'playing') return;
        const result = evaluate(guess);
        if (result == null) return;
        const fb = getFeedback(guess, target);
        setGuesses([...guesses, guess]);
        setFeedbacks([...feedbacks, fb]);
        if (guess === target) setStatus('won');
        else if (guesses.length === 6) setStatus('lost');
    };

    return { guesses, feedbacks, status, submitGuess };
}