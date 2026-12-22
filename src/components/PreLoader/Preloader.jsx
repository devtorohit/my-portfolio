import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './Preloader.css';

const WORDS = ['Hello', 'Hola', 'Bonjour', 'नमस्ते', 'Ciao', 'Rohit'];

const STEP_DURATIONS = [400, 400, 400, 400, 400, 400];

export default function Preloader({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  const stepTimerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const isLast = index === WORDS.length - 1;
    const delay = STEP_DURATIONS[index] ?? 260;

    stepTimerRef.current = setTimeout(() => {
      if (isLast) {
        setExiting(true);
        exitTimerRef.current = setTimeout(() => {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onFinish?.();
          }
        }, 700);
      } else {
        setIndex((prev) => prev + 1);
      }
    }, delay);

    return () => {
      clearTimeout(stepTimerRef.current);
    };
  }, [index, onFinish]);

  useEffect(() => {
    return () => {
      clearTimeout(stepTimerRef.current);
      clearTimeout(exitTimerRef.current);
    };
  }, []);

  const wordDurationMs = Math.max(
    110,
    Math.min(340, Math.round((STEP_DURATIONS[index] ?? 240) * 0.65))
  );

  return createPortal(
    <div
      className={exiting ? 'preloader is-exiting' : 'preloader'}
      aria-hidden={exiting}
    >
      <div className="preloader-content">
        <span className="preloader-dot" aria-hidden="true" />
        <span
          key={index}
          style={{ '--word-dur': `${wordDurationMs}ms` }}
          className={
            index === WORDS.length - 1
              ? 'preloader-word is-name'
              : 'preloader-word'
          }
        >
          {WORDS[index]}
        </span>
      </div>
    </div>,
    document.body
  );
}