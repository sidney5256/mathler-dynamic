import React from 'react';
import Tile from './Tile';

interface BoardProps {
    guesses: string[];
    feedbacks: ('green' | 'yellow' | 'gray')[][];
    maxGuesses?: number;
}

export default function Board({ guesses, feedbacks, maxGuesses = 6 }: BoardProps) {
    const rows = Array.from({ length: maxGuesses }, (_, i) => guesses[i] || '');
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {rows.map((guess, i) => (
                <div key={i} style={{ display: 'flex' }}>
                    {Array.from({ length: 6 }, (_, j) => (
                        <Tile
                        key={j}
                        value={guess[j] || ''}
                        color={feedbacks[i]?.[j] || 'gray'}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}