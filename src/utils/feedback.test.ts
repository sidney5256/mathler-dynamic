import { getFeedback } from './feedback';

describe('getFeedback', () => {
    it('marks all correct positions as green', () => {
        expect(getFeedback('3+4+5', '3+4+5')).toEqual(['green', 'green', 'green', 'green', 'green']);
    });

    it('marks correct characters in wrong positions as yellow', () => {
        expect(getFeedback('5+4+3', '3+4+5')).toEqual(['yellow', 'green', 'green', 'green', 'yellow']);
    });

    it('marks missing characters as gray', () => {
        expect(getFeedback('1+2+3', '3+4+5')).toEqual(['gray', 'green', 'gray', 'green', 'yellow']);
    });
});