import React, { useRef, useState, useEffect } from 'react';
import SubHeader from '../SubHeader/SubHeader';
import catOverviewImg from '../../assets/images/categories-overview.png';
import catCreateImg from '../../assets/images/categories-create.png';
import catDeleteImg from '../../assets/images/categories-delete.png';
import catEditImg from '../../assets/images/categories-edit.png';
import audiomImg from '../../assets/images/audiom-preview.png';
import audiomLikedImg from '../../assets/images/audiom-liked-song.png';
import './Project.css';

const projects = [
  {
    id: 'category-admin',
    index: '01',
    title: 'Category Management Dashboard',
    summary:
      'Hierarchical admin panel for organizing nested trees, safe concurrency updates, and fast catalog workflows.',
    tags: ['Node.js', 'MongoDB', 'Redis Locks', 'Admin UI'],
    shots: [
      { src: catOverviewImg, alt: 'Categories overview table and KPI counters' },
      { src: catCreateImg, alt: 'Create category modal with hierarchy rules' },
      { src: catDeleteImg, alt: 'Delete category confirmation modal' },
      { src: catEditImg, alt: 'Edit category modal for updating metadata' },
    ],
  },
  {
    id: 'audiom',
    index: '02',
    title: 'AudioM — Singing Platform',
    summary:
      'Interactive singing and music web app focused on responsive playback, clean typography, and smooth browsing.',
    tags: ['React', 'Custom CSS', 'Infinite Scroll', 'Audio UX'],
    shots: [
      { src: audiomImg, alt: 'AudioM singing website main interface' },
      { src: audiomLikedImg, alt: 'AudioM track browsing and player layout' },
    ],
  },
];

const Project = () => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);

  const state = useRef({
    dragging: false,
    startX: 0,
    lastX: 0,
    startOffset: 0,
    targetX: 0,
    currentX: 0,
    velocity: 0,
  });

  const [isDragging, setIsDragging] = useState(false);

  const getMaxOffset = () => {
    if (!viewportRef.current || !trackRef.current) return 0;
    return Math.max(
      0,
      trackRef.current.scrollWidth - viewportRef.current.clientWidth
    );
  };

  useEffect(() => {
    const animate = () => {
      const s = state.current;
      const maxOffset = getMaxOffset();

      if (!s.dragging && Math.abs(s.velocity) > 0.15) {
        s.targetX += s.velocity * 14;
        s.velocity *= 0.9;
      }

      // Clamp between -maxOffset and 0 (no scrolling past either end)
      s.targetX = Math.max(-maxOffset, Math.min(0, s.targetX));
      s.currentX += (s.targetX - s.currentX) * 0.14;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${s.currentX}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e) => {
      const maxOffset = getMaxOffset();
      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;

      if (maxOffset > 0 && e.cancelable) {
        e.preventDefault();
      }

      state.current.targetX -= delta * 1.1;
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', handleWheel);
  }, []);

  const onPointerDown = (e) => {
    const s = state.current;
    s.dragging = true;
    s.startX = e.clientX;
    s.lastX = e.clientX;
    s.startOffset = s.targetX;
    s.velocity = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    s.velocity = dx;
    s.lastX = e.clientX;
    s.targetX = s.startOffset + (e.clientX - s.startX) * 1.15;
  };

  const stopDrag = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    state.current.dragging = false;
    setIsDragging(false);
  };

  return (
    <div className="proj-shell">
      <SubHeader />
      <main
        ref={viewportRef}
        className={isDragging ? 'proj-viewport is-dragging' : 'proj-viewport'}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        aria-label="Projects horizontal showcase"
      >
        <div ref={trackRef} className="proj-master-track">
          {projects.map((project, idx) => (
            <React.Fragment key={project.id}>
              {/* Heading / Metadata Block */}
              <article
                className={idx > 0 ? 'proj-intro is-next' : 'proj-intro'}
              >
                <span className="proj-index">{project.index}</span>
                <h1 className="proj-title">{project.title}</h1>
                <p className="proj-summary">{project.summary}</p>
                <ul className="proj-tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="proj-tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>

              {/* All screenshots of this project in a single horizontal row */}
              {project.shots.map((shot, i) => (
                <figure key={`${project.id}-${i}`} className="proj-shot">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    draggable={false}
                    loading="lazy"
                  />
                </figure>
              ))}
            </React.Fragment>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Project;