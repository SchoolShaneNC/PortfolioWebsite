
function Home()
{
    return (
        <section id="home" className="home-section page-section">
            <div className="home-content">
                <h1 className="home-name">
                    <span>Shane</span>{' '}
                    <span>Milton</span>
                </h1>

                <h2 className="home-title">
                    Full Stack Developer
                </h2>

                <p className="home-description">
                    I'm a developer passionate about building
                    applications, exploring new technologies, and
                    creating practical solutions through code.
                </p>

                <div className="home-buttons">
               <a
                    href="/Shane Milton's Resume.pdf"
                    className="secondary-button resume-button"
                    download
                >
                    <span>Download Resume</span>

                    <svg
                        className="resume-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                </a>
                </div>

            </div>
        </section>
    );
}

export default Home;
