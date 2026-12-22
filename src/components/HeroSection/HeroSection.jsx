import React from 'react'
import './HeroSection.css';
import FannedCards from './HeroCardscomponent/FannedCards';

const HeroSection = () => {
  return (
    <main className="home-wrapper">
      <section className="hero-intro">
        <p className='intro-text-lg'>Hi, I'm Rohit — a Full Stack Engineer.</p>
        <p className='intro-text-md'>Design and Build a solution for team and company</p>
        <p className='intro-text-sm'><span className='green'>M</span><span className='yellow'>E</span><span className='blue'>R</span><span className='dark-green'>N</span><span className='end-text'>Specialist</span></p>
      </section>
      <FannedCards/>
    </main>
  )
}

export default HeroSection