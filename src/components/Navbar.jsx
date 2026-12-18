
import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const navigationItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
];

function Navbar({ onActiveSectionChange })
{
    const [activeSection, setActiveSection] = useState('home');
    const [indicatorStyle, setIndicatorStyle] = useState({});
    const [indicatorAnimating, setIndicatorAnimating] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const navRef = useRef(null);
    const linkRefs = useRef({});
    const pendingSectionRef = useRef(null);

    useEffect(() =>
    {
        const updateIndicator = () =>
        {
            const activeLink = linkRefs.current[activeSection];

            if (!activeLink || !navRef.current || !activeLink.offsetWidth) return;

            setIndicatorStyle({
                left: `${activeLink.offsetLeft}px`,
                width: `${activeLink.offsetWidth}px`
            });
        };

        updateIndicator();

        setIndicatorAnimating(true);

        const animationTimeout = window.setTimeout(() =>
        {
            setIndicatorAnimating(false);
        }, 460);

        const resizeObserver = new ResizeObserver(updateIndicator);

        if (navRef.current)
            resizeObserver.observe(navRef.current);

        window.addEventListener('resize', updateIndicator);

        return () =>
        {
            window.clearTimeout(animationTimeout);
            resizeObserver.disconnect();
            window.removeEventListener('resize', updateIndicator);
        };
    }, [activeSection]);

    useEffect(() =>
    {
        const sections = navigationItems
            .map(item => document.getElementById(item.id))
            .filter(Boolean);

        const visibleSections = new Map();

        const updateActiveSection = (sectionId) =>
        {
            setActiveSection(sectionId);
            onActiveSectionChange(sectionId);
        };

        const observer = new IntersectionObserver(
            entries =>
            {
                entries.forEach(entry =>
                {
                    if (entry.isIntersecting)
                        visibleSections.set(entry.target.id, entry.intersectionRatio);
                    else
                        visibleSections.delete(entry.target.id);
                });

                const pendingSection = pendingSectionRef.current;

                if (pendingSection)
                {
                    const targetEntry = entries.find(
                        entry => entry.target.id === pendingSection
                    );

                    if (!targetEntry || !targetEntry.isIntersecting) return;

                    pendingSectionRef.current = null;
                    updateActiveSection(pendingSection);

                    return;
                }

                const currentSections = [...visibleSections.entries()]
                    .sort((a, b) => b[1] - a[1]);

                if (currentSections.length > 0)
                    updateActiveSection(currentSections[0][0]);
            },
            {
                root: null,
                rootMargin: '-35% 0px -50% 0px',
                threshold: [0, 0.1, 0.25, 0.5, 0.75]
            }
        );

        sections.forEach(section => observer.observe(section));

        const handleScrollEnd = () =>
        {
            pendingSectionRef.current = null;
        };

        window.addEventListener('scrollend', handleScrollEnd);

        return () =>
        {
            observer.disconnect();
            window.removeEventListener('scrollend', handleScrollEnd);
        };
    }, [onActiveSectionChange]);

    const handleNavigation = (sectionId) =>
    {
        pendingSectionRef.current = sectionId;
        updateNavigation(sectionId);
        setMenuOpen(false);
    };

    const updateNavigation = (sectionId) =>
    {
        setActiveSection(sectionId);
        onActiveSectionChange(sectionId);
    };

    return (
        <header className="navbar">
            <nav className="navbar-container" aria-label="Main navigation">
                <a
                    href="#home"
                    className="navbar-logo"
                    onClick={() => handleNavigation('home')}
                >
                    SM<span>.</span>
                </a>

                <button
                    type="button"
                    className={`navbar-menu-button ${menuOpen ? 'open' : ''}`}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="navbar-links"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div
                    id="navbar-links"
                    className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
                    ref={navRef}
                >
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
                            onClick={() => handleNavigation(item.id)}
                        >
                            {item.label}
                        </a>
                    ))}

                    <span
                        className={`navbar-indicator ${
                            indicatorAnimating ? 'is-animating' : ''
                        }`}
                        style={indicatorStyle}
                        aria-hidden="true"
                    ></span>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
