import React, { useEffect, useRef, useState } from 'react';

/**
 * Custom dropdown that reuses the Eid animal dropdown styling (.custom-select).
 * options: [{ value, label }]
 */
export default function OptionSelect({ value, onChange, options, ariaLabel = 'Choose an option', id }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const selected = options.find(o => o.value === value) || options[0];

  return (
    <div className={`custom-select${open ? ' is-open' : ''}`} ref={ref}>
      <button
        id={id}
        type="button"
        className="custom-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span>{selected.label}</span>
        <span className="custom-select-chevron" aria-hidden="true">⌄</span>
      </button>
      <div className="custom-select-menu" role="listbox" aria-label={ariaLabel}>
        {options.map(option => (
          <button
            type="button"
            role="option"
            aria-selected={value === option.value}
            className={`custom-select-option${value === option.value ? ' is-selected' : ''}`}
            key={option.value}
            onClick={() => {
              onChange(option.value);
              setOpen(false);
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
