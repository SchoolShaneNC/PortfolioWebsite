import { useCallback, useEffect, useRef, useState } from 'react';
import {
    FiGithub,
    FiExternalLink,
    FiX,
    FiChevronLeft,
    FiChevronRight
} from 'react-icons/fi';

import projects from '../data/projects';

function Projects()
{
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);

  const closeModal = useCallback(() =>
{
    setSelectedProject(null);
    setActiveImageIndex(0);
}, []);



    const openModal = (project) =>
    {
        setSelectedProject(project);
        setActiveImageIndex(0);
    };

   const changeImage = useCallback((direction) =>
{
    if (!selectedProject || selectedProject.images.length < 2) return;

    setActiveImageIndex(currentIndex =>
    {
        const imageCount = selectedProject.images.length;

        return (
            currentIndex + direction + imageCount
        ) % imageCount;
    });
}, [selectedProject]);


    


    useEffect(() =>
    {
        if (!selectedProject) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) =>
        {
            if (event.key === 'Escape')
            {
                closeModal();
                return;
            }

            if (event.key === 'ArrowRight')
                changeImage(1);

            if (event.key === 'ArrowLeft')
                changeImage(-1);

            if (event.key === 'Tab')
            {
                const focusableElements = modalRef.current?.querySelectorAll(
                    'button, a[href], [tabindex]:not([tabindex="-1"])'
                );

                if (!focusableElements?.length) return;

                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === firstElement
                )
                {
                    event.preventDefault();
                    lastElement.focus();
                }
                else if (
                    !event.shiftKey &&
                    document.activeElement === lastElement
                )
                {
                    event.preventDefault();
                    firstElement.focus();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () =>
        {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    },[selectedProject, closeModal, changeImage]);

    

    return (
        <section
            id="projects"
            className="projects-section page-section"
            aria-labelledby="projects-heading"
        >
            <div className="section-content projects-content">
                <p className="section-label">MY WORK</p>

                <h2
                    id="projects-heading"
                    className="section-heading-animated"
                >
                    Projects
                </h2>

                <p className="section-placeholder projects-introduction">
                    A collection of applications, coursework, and
                    development projects I've worked on.
                </p>

                <div className="projects-grid">
                    {projects.map(project => (
                        <article
                            className="project-card"
                            key={project.id}
                        >
                            <div className="project-image">
                                {project.images.length > 0 ? (
                                    <img
                                        src={project.images[0].src}
                                        alt={project.images[0].alt}
                                    />
                                ) : (
                                    <div className="project-image-placeholder">
                                        <span>PROJECT PREVIEW</span>
                                        <p>{project.title}</p>
                                    </div>
                                )}

                                {project.featured && (
                                    <span className="project-featured">
                                        Featured
                                    </span>
                                )}
                            </div>

                            <div className="project-card-content">
                                <h3>{project.title}</h3>

                                <p className="project-short-description">
                                    {project.shortDescription}
                                </p>

                                {project.technologies.length > 0 && (
                                    <div className="project-technologies">
                                        {project.technologies.map(technology => (
                                            <span
                                                className="project-tech-badge"
                                                key={technology}
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="project-card-actions">
                                    {project.githubUrl && (
                                        <a
                                            className="project-github-link"
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View ${project.title} GitHub repository`}
                                        >
                                            <FiGithub />
                                            GitHub
                                        </a>
                                    )}

                                    <button
                                        className="project-details-button"
                                        type="button"
                                        onClick={() => openModal(project)}
                                    >
                                        View Details
                                        <FiExternalLink />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {selectedProject && (
                <div
                    className="project-modal-overlay"
                    onMouseDown={event =>
                    {
                        if (event.target === event.currentTarget)
                            closeModal();
                    }}
                >
                    <div
                        className="project-modal"
                        ref={modalRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-modal-title"
                    >
                        <button
                            className="project-modal-close"
                            type="button"
                            onClick={closeModal}
                            ref={closeButtonRef}
                            aria-label="Close project details"
                        >
                            <FiX />
                        </button>

                        <div className="project-modal-content">
                            <p className="section-label">PROJECT DETAILS</p>

                            <h2 id="project-modal-title">
                                {selectedProject.title}
                            </h2>

                            <p className="project-modal-description">
                                {selectedProject.description}
                            </p>

                            {selectedProject.technologies.length > 0 && (
                                <div className="project-modal-section">
                                    <h3>Technologies</h3>

                                    <div className="project-technologies">
                                        {selectedProject.technologies.map(technology => (
                                            <span
                                                className="project-tech-badge"
                                                key={technology}
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {selectedProject.features.length > 0 && (
                                <div className="project-modal-section">
                                    <h3>Key Features</h3>

                                    <ul className="project-feature-list">
                                        {selectedProject.features.map(feature => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="project-modal-section">
                                <h3>Screenshots</h3>

                                {selectedProject.images.length > 0 ? (
                                    <div className="project-gallery">
                                        <div className="project-gallery-main">
                                            <img
                                                src={
                                                    selectedProject.images[activeImageIndex].src
                                                }
                                                alt={
                                                    selectedProject.images[activeImageIndex].alt
                                                }
                                            />

                                            {selectedProject.images.length > 1 && (
                                                <>
                                                    <button
                                                        className="gallery-arrow gallery-previous"
                                                        type="button"
                                                        onClick={() => changeImage(-1)}
                                                        aria-label="Previous screenshot"
                                                    >
                                                        <FiChevronLeft />
                                                    </button>

                                                    <button
                                                        className="gallery-arrow gallery-next"
                                                        type="button"
                                                        onClick={() => changeImage(1)}
                                                        aria-label="Next screenshot"
                                                    >
                                                        <FiChevronRight />
                                                    </button>

                                                    <span className="gallery-counter">
                                                        {activeImageIndex + 1} / {selectedProject.images.length}
                                                    </span>
                                                </>
                                            )}
                                        </div>

                                        {selectedProject.images.length > 1 && (
                                            <div className="project-gallery-thumbnails">
                                                {selectedProject.images.map((image, index) => (
                                                    <button
                                                        className={`gallery-thumbnail ${
                                                            index === activeImageIndex ? 'active' : ''
                                                        }`}
                                                        type="button"
                                                        key={`${image.alt}-${index}`}
                                                        onClick={() => setActiveImageIndex(index)}
                                                        aria-label={`Show screenshot ${index + 1}`}
                                                        aria-pressed={index === activeImageIndex}
                                                    >
                                                        <img
                                                            src={image.src}
                                                            alt=""
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="project-gallery-placeholder">
                                        <span>SCREENSHOTS COMING SOON</span>
                                        <p>Project images will be added here</p>
                                    </div>
                                )}
                            </div>

                            <div className="project-modal-links">
                                {selectedProject.githubUrl && (
                                    <a
                                        href={selectedProject.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-modal-link"
                                    >
                                        <FiGithub />
                                        GitHub Repository
                                    </a>
                                )}

                                {selectedProject.demoUrl && (
                                    <a
                                        href={selectedProject.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-modal-link"
                                    >
                                        <FiExternalLink />
                                        Live Demo
                                    </a>
                                )}

                                {selectedProject.downloadUrl && (
                                    <a
                                        href={selectedProject.downloadUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-modal-link"
                                    >
                                        <FiExternalLink />
                                        Download
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Projects;
