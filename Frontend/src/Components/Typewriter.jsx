import React, { useState, useEffect } from 'react';

const Typewriter = ({ texts, speed = 150, delay = 2000 }) => {
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentString = texts[textIndex];

    if (charIndex < currentString.length) {
      const timeout = setTimeout(() => {
        setCurrentText((prev) => prev + currentString.charAt(charIndex));
        setCharIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentText('');
        setCharIndex(0);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }, delay);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, textIndex, texts, speed, delay]);

  return (
    <h2 className="text-2xl md:text-3xl mt-4 text-red-500 font-semibold min-h-[40px]">
      {currentText}
      <span className="animate-pulse">|</span>
    </h2>
  );
};

export default Typewriter;
