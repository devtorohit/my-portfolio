import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./SubHeader.css";

const NAV_ITEMS = [
    { label: "Home", to: "/" },
    { label: "Education", to: "/education" },
    { label: "Projects", to: "/projects" },
    { label: "Backend", to: "/backend/info" },
    { label: "About", to: "/about" },
];

export default function SubHeader() {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    // Route change pe drawer automatic close
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    // Esc key + body scroll lock jab drawer open ho
    useEffect(() => {
        if (!open) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <>
            <header className="subpage-header">
                <div className="subpage-header__left">
                    <button
                        type="button"
                        className="mobile-menu-btn"
                        aria-label="Open navigation menu"
                        aria-expanded={open}
                        aria-controls="mobile-nav-drawer"
                        onClick={() => setOpen(true)}
                    >
                    <i className="ri-menu-line" aria-hidden="true" />
                    </button>

                    <span className="brand-logo">
                        Developer
                    </span>
                </div>

                <nav className="desktop-nav" aria-label="Primary">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={pathname === item.to ? "is-active" : ""}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <Link to="/about" className="collab-pill">
                    <span>Let&apos;s Collab</span>
                    <i className="ri-arrow-right-up-line" aria-hidden="true" />
                </Link>
            </header>

            <div
                className={`mobile-drawer-backdrop ${open ? "is-open" : ""}`}
                onClick={() => setOpen(false)}
                aria-hidden={!open}
            />

            <aside
                id="mobile-nav-drawer"
                className={`mobile-drawer ${open ? "is-open" : ""}`}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
            >
                <div className="mobile-drawer__top">
                    <span className="mobile-drawer__brand">Developer</span>
                    <button
                        type="button"
                        className="mobile-drawer__close"
                        aria-label="Close navigation menu"
                        onClick={() => setOpen(false)}
                    >
                        ×
                    </button>
                </div>

                <nav className="mobile-drawer__links">
                    {NAV_ITEMS.map((item, idx) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={pathname === item.to ? "is-active" : ""}
                            onClick={() => setOpen(false)}
                        >
                            <span className="mobile-drawer__index">0{idx + 1}</span>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="mobile-drawer__footer">
                    <Link
                        to="/about"
                        className="mobile-drawer__cta"
                        onClick={() => setOpen(false)}
                    >
                        Let&apos;s Collab ↗
                    </Link>
                </div>
            </aside>
        </>
    );
}