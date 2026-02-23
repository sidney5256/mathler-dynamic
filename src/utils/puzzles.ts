import { evaluate } from 'mathjs';

export function getDailyPuzzle() {
    const dateKey = new Date().toISOString().slice(0, 10);
    const seed = Array.from(dateKey).reduce((a, c) => a + c.charCodeAt(0), 0);
    const options = ['3+4+5', '2*6', '9+3', '8+4', '15-3', '2*3*2'];
    const target = options[seed % options.length];
    const value = evaluate(target);
    return { target, value };
}