import React from 'react';

interface TileProps {
    value: string;
    color: 'green' | 'yellow' | 'gray';
}

export default function Tile({ value, color }: TileProps) {
    const bg = color === 'green' ? '#6aaa64' : color === 'yellow' ? '#c9b458' : '#787c7e';
    return (
        <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: bg, color: 'white', fontWeight: 'bold', borderRadius: 4, margin: 2, }}>
            {value}
        </div>
    )
}