import React from 'react'
import SubHeader from '../SubHeader/SubHeader'
import "./About.css"
const focusTags = [
  'Full Stack (MERN)',
  'Backend & APIs',
  'Redis & Caching',
  'System Design Basics',
  'Data Structures',
  'Clean CSS',
];
const About = () => {
  return (
    <>
      <SubHeader />
      <main className="about-main">
        <section className="about-hero" aria-labelledby="about-heading">
          <h1 id="about-heading" className="about-title">
            More curious than
            <br />
            I am certain.
          </h1>

          <p className="about-bio">
            I'm Rohit, a Software Engineer with a BCA background specializing in full-stack systems. I build responsive React interfaces backed by reliable APIs, distributed caching, and sound data architecture.
          </p>

          <div className="about-focus">
            <p className="about-focus-label">Things I&apos;m currently into</p>

            <ul className="about-tags" aria-label="Technical focus areas">
              {focusTags.map((tag) => (
                <li key={tag} className="about-tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  )
}

export default About