import { evaluate as mathEval } from 'mathjs';

export function evaluate(expr: string): number | null {
    const trimmed = expr.trim();
    if (!/^[0-9+\-*/\s]+$/.test(trimmed)) return null;
    if (/^[+\-*/]/.test(trimmed) || /[+\-*/]$/.test(trimmed)) return null;
    if (/[+\-*/]{2,}/.test(trimmed)) return null;
    try {
        const result = mathEval(trimmed);
        if (typeof result !== 'number' || !isFinite(result)) return null;
        return result;
    } catch {
        return null;
    }
}