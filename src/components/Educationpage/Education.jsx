import { useState , useEffect } from 'react'
import SubHeader from '../SubHeader/SubHeader'
import collegeImg from '../../assets/images/collageimg.jpeg'
import "./Education.css"
const timeline = [
  {
    year: '2022',
    label: 'Schooling',
    title: 'Higher Secondary Education',
    subtitle: 'Built core fundamentals in mathematics, logic, and problem solving.',
    active: false,
  },
  {
    year: 'Diploma',
    label: '1.5-Year Program',
    title: 'Full Stack Development',
    subtitle: 'Hands-on training in MERN stack, REST APIs, and database design.',
    active: false,
  },
  {
    year: '2026 – Present',
    label: 'Amity University Online',
    title: 'Bachelor of Computer Applications (BCA)',
    subtitle: 'Core CS fundamentals, data structures, C programming, and theory.',
    active: true,
  },
  {
    year: 'Ongoing',
    label: 'Self-Directed Engineering',
    title: 'Backend Architecture & Systems',
    subtitle: 'Redis distributed locking, caching strategies, and DSA practice.',
    active: false,
  },
];
const Education = () => {
  const [activeIndex, setActiveIndex] = useState(2); // starts on BCA
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % timeline.length);
    }, 2600); // moves to next achievement every 2.6s

    return () => clearInterval(timer);
  }, [isPaused]);
  return (
    <>
      <SubHeader />
      <main className="edu-page">
        <div className="edu-grid">
          {/* Left: Headline */}
          <section className="edu-left">
            <h1 className="edu-title">
              The Foundation
              <br />
              Behind My Work
            </h1>
            <p className="edu-desc">
              A mix of formal education and self-directed backend engineering
              that shapes how I design, build, and scale web applications.
            </p>
          </section>

          <section
            className="edu-right"
            aria-label="Education timeline"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <ul className="edu-timeline">
              {timeline.map((item, idx) => (
                <li
                  key={item.title}
                  className={idx === activeIndex ? 'edu-item is-active' : 'edu-item'}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <span className="edu-year">{item.year}</span>
                  <div className="edu-content">
                    <span className="edu-label">{item.label}</span>
                    <h2 className="edu-item-title">{item.title}</h2>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Bottom: College image banner */}
        <section className="edu-campus" aria-label="College campus">
          <img
            src={collegeImg}
            alt="Amity University campus"
            className="edu-campus-img"
            loading="lazy"
          />
        </section>
      </main>
    </>
  )
}

export default Education