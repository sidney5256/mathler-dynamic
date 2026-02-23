import { evaluate } from './evaluate';

describe('evaluate', () => {
    it('evaluates simple addition', () => {
        expect(evaluate('2+3')).toBe(5);
    });

    it('respects operator precedence', () => {
        expect(evaluate('2+3*4')).toBe(14);
    });

    it('returns null for invalid expressions', () => {
        expect(evaluate('2++3')).toBeNull();
        expect(evaluate('abc')).toBeNull();
    });
});