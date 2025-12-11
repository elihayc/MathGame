import React from 'react';

export default function FractionInput({ value, onChange, readOnly = false, placeholderN = "?", placeholderD = "?" }) {
    const handleChange = (part, val) => {
        if (readOnly) return;
        onChange({ ...value, [part]: val });
    };

    return (
        <div className="fraction-input" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', margin: '0 0.5rem', verticalAlign: 'middle' }}>
            <input
                type="number"
                value={value.n}
                onChange={(e) => handleChange('n', e.target.value)}
                className="glass-input"
                placeholder={placeholderN}
                style={{
                    width: '70px',
                    height: '60px',
                    textAlign: 'center',
                    background: readOnly ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.25)',
                    border: '2px solid rgba(255,255,255,0.5)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '1.8rem',
                    fontWeight: 'bold',
                    outline: 'none',
                    transition: 'all 0.2s ease'
                }}
                onFocus={(e) => e.target.style.background = 'rgba(255,255,255,0.4)'}
                onBlur={(e) => e.target.style.background = 'rgba(255,255,255,0.25)'}
                readOnly={readOnly}
            />
            <div style={{ width: '100%', height: '4px', background: '#fff', margin: '6px 0', borderRadius: '2px' }}></div>
            <input
                type="number"
                value={value.d}
                onChange={(e) => handleChange('d', e.target.value)}
                className="glass-input"
                placeholder={placeholderD}
                style={{
                    width: '70px',
                    height: '60px',
                    textAlign: 'center',
                    background: readOnly ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.25)',
                    border: '2px solid rgba(255,255,255,0.5)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '1.8rem',
                    fontWeight: 'bold',
                    outline: 'none',
                    transition: 'all 0.2s ease'
                }}
                onFocus={(e) => e.target.style.background = 'rgba(255,255,255,0.4)'}
                onBlur={(e) => e.target.style.background = 'rgba(255,255,255,0.25)'}
                readOnly={readOnly}
            />
        </div>
    );
}
