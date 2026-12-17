
function Home()
{
    return (
        <section id="home" className="home-section page-section">
            <div className="home-content">
                <p className="home-intro-label">
                    WELCOME TO MY PORTFOLIO
                </p>

                <h1>
                    Shane <span>Milton</span>
                </h1>

                <h2>Full Stack Developer</h2>

                <p className="home-description">
                    I'm a developer passionate about building
                    applications, exploring new technologies, and
                    creating practical solutions through code.
                </p>

                <div className="home-buttons">
                    <a href="#projects" className="primary-button">
                        View Projects
                    </a>

                    <button
                        type="button"
                        className="secondary-button"
                        disabled
                        title="Resume PDF coming soon"
                    >
                        Download Resume
                    </button>
                </div>

                <p className="resume-placeholder">
                    Resume PDF coming soon
                </p>
            </div>
        </section>
    );
}

export default Home;
