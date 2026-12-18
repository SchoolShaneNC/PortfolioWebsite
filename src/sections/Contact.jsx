
import {
    FiMail,
    FiLinkedin,
    FiGithub,
    FiPhone,
    FiMapPin,
    FiCalendar
} from 'react-icons/fi';

function Contact()
{
    return (
        <section id="contact" className="contact-section page-section">
            <div className="contact-content">

                <div className="contact-layout">

                    {/* Contact Introduction */}

                    <div className="contact-introduction">
                        <p className="section-label">GET IN TOUCH</p>

                        <h2>
                            Let's Connect<span>.</span>
                        </h2>

                        <p className="contact-message">
                            Interested in working together or learning
                            more about my experience? I'd be happy to
                            connect and discuss potential opportunities
                        </p>

                        <div className="contact-meeting">
                            <FiCalendar />

                            <p>
                                I'm interested in arranging an interview
                                or meeting to discuss how I could
                                contribute to your team
                            </p>
                        </div>

                        <div className="contact-location">
                            <FiMapPin />

                            <span>
                                Based in the Greater Toronto Area,
                                Ontario, Canada
                            </span>
                        </div>
                    </div>

                    {/* Contact Links */}

                    <div className="contact-links">

                        <a
                            href="mailto:shanemilton72@gmail.com"
                            className="contact-card"
                        >
                            <div className="contact-card-icon">
                                <FiMail />
                            </div>

                            <div>
                                <h3>Email</h3>
                                <p>shanemilton72@gmail.com</p>
                            </div>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/shanemilton-dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card"
                        >
                            <div className="contact-card-icon">
                                <FiLinkedin />
                            </div>

                            <div>
                                <h3>LinkedIn</h3>
                                <p>Connect with me professionally</p>
                            </div>
                        </a>

                        <a
                            href="https://github.com/SchoolShaneNC"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card"
                        >
                            <div className="contact-card-icon">
                                <FiGithub />
                            </div>

                            <div>
                                <h3>GitHub</h3>
                                <p>Explore my projects and code</p>
                            </div>
                        </a>

                        <a
                            href="tel:+19052431246"
                            className="contact-card"
                        >
                            <div className="contact-card-icon">
                                <FiPhone />
                            </div>

                            <div>
                                <h3>Phone</h3>
                                <p>905-243-1246</p>
                            </div>
                        </a>

                    </div>

                </div>

                {/* Portfolio Footer */}

                <div className="contact-footer">
                    <p>
                        Built with <span>React</span>, JavaScript,
                        Vite and CSS
                    </p>

                    <p>
                        Deployed on <span>Vercel</span>
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Contact;
