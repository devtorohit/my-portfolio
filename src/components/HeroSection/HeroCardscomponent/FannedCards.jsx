import React from 'react';
import { Link } from "react-router-dom"
import './FannedCards.css';
const cards = [
  {
    id: '01',
    title: 'Education',
    color: '#5b84d6',
    tilt: '-10deg',
    offsetY: '28px',
    pattern: 'grid-dots',
    to:'/education'
  },
  {
    id: '02',
    title: 'Projects',
    color: '#d16d73',
    tilt: '-4deg',
    offsetY: '6px',
    pattern: 'triangle-dots',
    to:'/projects'
  },
  {
    id: '03',
    title: 'Backend',
    color: '#b57edc',
    tilt: '4deg',
    offsetY: '6px',
    pattern: 'columns-dots',
    to:'/backend/info'
  },
  {
    id: '04',
    title: 'About',
    color: '#e0b938',
    tilt: '10deg',
    offsetY: '28px',
    pattern: 'ring-dots',
    to:'/about'
  },
];

function CardArtwork({ type }) {
  if (type === 'triangle-dots') {
    return (
      <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
        <polygon points="20,25 100,25 60,95" fill="rgba(255,255,255,0.18)" />
        {[35, 50, 65, 80].map((x) =>
          [38, 54, 70].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="rgba(255,255,255,0.75)" />
          ))
        )}
      </svg>
    );
  }

  if (type === 'columns-dots') {
    return (
      <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
        <rect x="24" y="20" width="72" height="80" rx="6" fill="rgba(255,255,255,0.16)" />
        {[36, 54, 72, 86].map((x, idx) =>
          [34, 50, 66, 82].map((y) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="4.2"
              fill={idx % 2 === 0 ? '#ffffff' : 'rgba(255,255,255,0.45)'}
            />
          ))
        )}
      </svg>
    );
  }

  if (type === 'ring-dots') {
    return (
      <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="22" fill="rgba(255,255,255,0.28)" />
        {[28, 44, 60, 76, 92].map((x) =>
          [28, 44, 60, 76, 92].map((y) => {
            const onBorder = x === 28 || x === 92 || y === 28 || y === 92;
            return (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="4"
                fill={onBorder ? '#ffffff' : 'rgba(255,255,255,0.5)'}
              />
            );
          })
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
      <rect x="20" y="24" width="34" height="34" rx="4" fill="rgba(255,255,255,0.28)" />
      <rect x="66" y="64" width="34" height="34" rx="4" fill="rgba(255,255,255,0.22)" />
      {[68, 81, 94].map((x) =>
        [26, 39, 52].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.2" fill="#ffffff" />
        ))
      )}
      {[24, 37, 50].map((x) =>
        [68, 81, 94].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.2" fill="rgba(255,255,255,0.8)" />
        ))
      )}
    </svg>
  );
}


const FannedCards = () => {
  return (
    <section className="deck-section" aria-label="Portfolio sections">
      <div className="deck-row">
        {/* Left decorative blank card */}
        <div className="deck-card deck-card--blank blank-left" aria-hidden="true" />

        {/* Main 4 interactive cards */}
        {cards.map((card) => (
          <Link 
          className='deck-card' 
          style={{
            '--card-bg': card.color,
            '--tilt': card.tilt,
            '--offset-y': card.offsetY,
          }}
          to={card.to}
          >
            <div className="deck-card-top">
              <span className="deck-title">{card.title}</span>
              <span className="deck-num">{card.id}</span>
            </div>

            <CardArtwork type={card.pattern} />


          </Link>
        ))}

        {/* Right decorative blank card */}
        <div className="deck-card deck-card--blank blank-right" aria-hidden="true" />
      </div>
    </section>
  )
}

export default FannedCards