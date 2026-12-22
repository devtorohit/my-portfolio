import React, { useEffect, useRef, useState } from 'react';
import './ScrollNudge.css';

const MESSAGES = [
  'Still scrolling? I admire your optimism.',
  'Single-screen layout — no extra scroll needed.',
  'Everything fits right here. Try the nav above.',
  'Plot twist: there is no bottom of this page.',
];

export default function ScrollNudge({
  messages = MESSAGES,
  cooldownMs = 2600,
  visibleMs = 2400,
}) {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  const hideTimerRef = useRef(null);
  const lastTriggerRef = useRef(0);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    const trigger = () => {
      const now = Date.now();
      if (now - lastTriggerRef.current < cooldownMs) return;

      // Only nudge if user is near the bottom (or page has no vertical scroll)
      const doc = document.documentElement;
      const noVerticalScroll = doc.scrollHeight <= window.innerHeight + 4;
      const nearBottom =
        window.scrollY + window.innerHeight >= doc.scrollHeight - 24;

      if (!noVerticalScroll && !nearBottom) return;

      lastTriggerRef.current = now;
      setIndex((prev) => (prev + 1) % messages.length);
      setVisible(true);

      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, visibleMs);
    };

    const onWheel = (e) => {
      if (e.deltaY > 18) trigger();
    };

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e) => {
      const startY = touchStartYRef.current;
      const currentY = e.touches[0]?.clientY;
      if (startY !== null && currentY !== undefined && startY - currentY > 28) {
        trigger();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      clearTimeout(hideTimerRef.current);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [cooldownMs, visibleMs, messages.length]);

  return (
    <div
      className={visible ? 'scroll-nudge is-visible' : 'scroll-nudge'}
      role="status"
      aria-live="polite"
    >
      <div className="scroll-nudge-curve">
        <p className="scroll-nudge-text">
          {messages[index]}{' '}
          <span className="scroll-nudge-emoji" aria-hidden="true">
            😌
          </span>
        </p>
      </div>
    </div>
  );
}