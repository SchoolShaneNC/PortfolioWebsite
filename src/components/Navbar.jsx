
import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const navigationItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
];

function Navbar()
{
    const [activeSection, setActiveSection] = useState('home');
    const [indicatorStyle, setIndicatorStyle] = useState({});
    const navRef = useRef(null);
    const linkRefs = useRef({});

    useEffect(() =>
    {
        const updateIndicator = () =>
        {
            const activeLink = linkRefs.current[activeSection];
            const nav = navRef.current;

            if (!activeLink || !nav) return;

            setIndicatorStyle({
                width: `${activeLink.offsetWidth}px`,
                transform: `translateX(${activeLink.offsetLeft}px)`
            });
        };

        updateIndicator();

        window.addEventListener('resize', updateIndicator);

        return () => window.removeEventListener('resize', updateIndicator);
    }, [activeSection]);

    useEffect(() =>
    {
        const sections = navigationItems
            .map(item => document.getElementById(item.id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            entries =>
            {
                const visibleSections = entries
                    .filter(entry => entry.isIntersecting)
                    .sort((a, b) =>
                        b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0)
                    setActiveSection(visibleSections[0].target.id);
            },
            {
                root: null,
                rootMargin: '-25% 0px -55% 0px',
                threshold: [0, 0.1, 0.25, 0.5, 0.75]
            }
        );

        sections.forEach(section => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <header className="navbar">
            <nav className="navbar-container" aria-label="Main navigation">
                <a href="#home" className="navbar-logo">
                    SM<span>.</span>
                </a>

                <div className="navbar-links" ref={navRef}>
                    {navigationItems.map(item => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            ref={element =>
                                linkRefs.current[item.id] = element
                            }
                            className={`navbar-link ${
                                activeSection === item.id ? 'active' : ''
                            }`}
                            aria-current={
                                activeSection === item.id ? 'location' : undefined
                            }
                        >
                            {item.label}
                        </a>
                    ))}

                    <span
                        className="navbar-indicator"
                        style={indicatorStyle}
                    ></span>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
