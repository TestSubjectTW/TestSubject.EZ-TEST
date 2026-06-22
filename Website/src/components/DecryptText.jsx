import { useState, useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@!%^&*';

export default function DecryptText({ text, className, style }) {
  const [display, setDisplay] = useState(text);
  const [hovered, setHovered] = useState(false);
  const intervalRef = useRef(null);
  const iterRef = useRef(0);

  useEffect(() => {
    if (hovered) {
      iterRef.current = 0;
      intervalRef.current = setInterval(() => {
        iterRef.current++;
        setDisplay(
          text
            .split('')
            .map((char, i) => {
              if (char === ' ') return ' ';
              if (i < iterRef.current) return char;
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join('')
        );
        if (iterRef.current >= text.length) {
          clearInterval(intervalRef.current);
          setDisplay(text);
        }
      }, 40);
    } else {
      clearInterval(intervalRef.current);
      setDisplay(text);
    }
    return () => clearInterval(intervalRef.current);
  }, [hovered, text]);

  return (
    <span
      className={className}
      style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {display}
    </span>
  );
}