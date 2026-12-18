
import { useEffect, useRef, useState } from 'react';
import portrait from '../assets/images/portrait.jpeg';

function About()
{
    const aboutRef = useRef(null);
    const [animationState, setAnimationState] = useState('static');

    useEffect(() =>
    {
        const section = aboutRef.current;

        if (!section) return;

        setAnimationState('waiting');

        const observer = new IntersectionObserver(
            ([entry]) =>
            {
                if (entry.isIntersecting)
                {
                    setAnimationState('visible');
                    observer.disconnect();
                }
            },
            {
                threshold: 0.15
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            ref={aboutRef}
            className={`about-section page-section about-${animationState}`}
            aria-labelledby="about-heading"
        >
            <div className="about-layout">

                <div className="about-portrait">
                    <div className="portrait-panel"></div>

                 <img
                        src={portrait}
                        alt="Portrait of Shane Milton"
                        className="about-photo"
                    />
                </div>

                <div className="about-content">

                    <p className="section-label">
                        GET TO KNOW ME
                    </p>

                    <h2 id="about-heading">
                        About <span>Me</span>
                    </h2>

                    <blockquote className="about-mission">
                        <p>
                            I believe the most important thing in life is creating
                            a life you're happy to live.
                        </p>
                    </blockquote>

                    <div className="about-introduction">
                        <p>
                            I'm Shane Milton. I started learning computer science
                            at the beginning of high school, and it wasn't long before
                            I wanted my future to go in this direction
                        </p>

                        <p>
                            I am graduated from Niagara College, during my time I studied
                            Computer Programming and Analysis; Graduating with President's Honour Roll recognition.
                        </p>

                        <p>
                         Along the way, I gained professional experience working as a Junior Full Stack Developer. 
                         During my studies, I collaborated with a team on a community-sponsored project, 
                         developing a complete application for a local business. Both experiences gave me opportunities 
                         to apply my skills, and grow as a developer.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default About;
