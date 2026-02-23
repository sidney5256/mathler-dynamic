export function getFeedback(guess: string, target: string): ('green' | 'yellow' | 'gray')[] {
    const res = Array(guess.length).fill('gray');
    const used = Array(target.length).fill(false);

    for(let i = 0; i < guess.length; i++) {
        if(guess[i] === target[i]) {
            res[i] = 'green';
            used[i] = true;
        }
    }

    for(let i = 0; i < guess.length; i++) {
        if(res[i] === 'green') continue;
        const idx = target.split('').findIndex((c, j) => c === guess[i] && !used[j]);
        if(idx !== -1) {
            res[i] = 'yellow';
            used[idx] = true;
        }
    }

    return res;
}