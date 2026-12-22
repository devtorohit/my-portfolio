import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import './SubHeader.css';

const navLinks = [
    { label: 'Home', to: '/', end: true },
    { label: 'Education', to: '/education' },
    { label: 'Projects', to: '/projects' },
    { label: 'Backend', to: '/backend/info' },
    { label: 'About', to: '/about' },
];

const SubHeader = () => {
    return (
        <header className="sub-header">
            <div className="sub-header-inner">
                <span className='sub-brand'>
                    Developer
                </span>

                <nav className="sub-nav" aria-label="Primary navigation">
                    <ul className="sub-nav-list">
                        {navLinks.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    className={({ isActive }) =>
                                        isActive ? 'sub-nav-link is-active' : 'sub-nav-link'
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className='sub-header-cta'>
                    <p>Let's Collab</p>
                    <span className="sub-cta-circle">
                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                    </span>
                </div>
            </div>
        </header>
    )
}

export default SubHeader