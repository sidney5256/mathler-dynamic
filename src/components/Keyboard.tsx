import React from 'react';

interface KeyboardProps {
    onKey: (key: string) => void;
}

const KEYS = ['1','2','3','4','5','6','7','8','9','0','+','-',',','*','/','DEL','ENTER'];

export default function Keyboard({ onKey }: KeyboardProps) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 40px)', gap: '6px', justifyContent: 'center', marginTop: '20px', }}>
            {KEYS.map(k => (
                <button key={k} onClick={() => onKey(k)} style={{ height: '40px', borderRadius: '4px', background: '#d3d6da', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: 'background 0.2s', }} 
                onMouseOver={(e) => ((e.target as HTMLButtonElement).style.background = '#b8babc')}
                onMouseOut={(e) => ((e.target as HTMLButtonElement).style.background = '#d3d6da')}>
                    {k}
                </button>
            ))}
            </div>
    );
}