
import {
    FiCode,
    FiDatabase,
    FiCloud,
    FiServer,
    FiMonitor
} from 'react-icons/fi';

const experiences = [
    {
        title: 'Junior Software Developer',
        company: 'Homni',
        location: 'Niagara Falls, ON',
        dates: 'October 2026 – Present',
        description: 'Develop and maintain full-stack functionality for a production CRM application, working collaboratively with team members to implement features, improve existing functionality, and resolve issues.',
        technologies: [
            { name: 'React', icon: FiCode },
            { name: 'JSX', icon: FiCode },
            { name: 'TypeScript', icon: FiCode },
            { name: 'PostgreSQL', icon: FiDatabase },
            { name: 'Cloud-hosted technologies', icon: FiCloud }
        ],
        contributions: [
            'Implement interface enhancements, feature requests, and bug fixes through a ticket-driven workflow',
            'Collaborate with founders and team members on technical and product decisions',
            'Contribute to backend functionality and database operations supporting business workflows'
        ]
    },
    {
        title: 'ITS Service Worker',
        company: 'Niagara College',
        location: 'Welland, ON',
        dates: 'September 2026 – January 2027',
        description: 'Provided technical support to end users, troubleshooting hardware, software, and network issues to maintain reliable access to technology.',
        technologies: [
            { name: 'Enterprise software', icon: FiMonitor },
            { name: 'Operating systems', icon: FiServer },
            { name: 'Network infrastructure', icon: FiDatabase }
        ],
        contributions: [
            'Diagnosed and resolved hardware, software, and network issues',
            'Supported end users and helped reduce technical downtime',
            'Worked with enterprise systems and network infrastructure'
        ]
    }
];

function Experience()
{
    return (
        <section
            id="experience"
            className="experience-section page-section"
            aria-labelledby="experience-heading"
        >
            <div className="section-content experience-content">
                <p className="section-label">MY BACKGROUND</p>

                <h2
                    id="experience-heading"
                    className="section-heading-animated"
                >
                    Experience
                </h2>

                <p className="section-placeholder experience-introduction">
                    An overview of my professional experience,
                    development work, and the skills I've gained
                    along the way.
                </p>

                <div className="experience-list">
                    {experiences.map(experience => (
                        <article
                            className="experience-entry"
                            key={experience.title}
                        >
                            <div className="experience-entry-heading">
                                <div>
                                    <h3>{experience.title}</h3>

                                    <p className="experience-company">
                                        {experience.company}
                                    </p>

                                    <p className="experience-location">
                                        {experience.location}
                                    </p>
                                </div>

                                <span className="experience-dates">
                                    {experience.dates}
                                </span>
                            </div>

                            <p className="experience-description">
                                {experience.description}
                            </p>

                            <div className="experience-details">
                                <div>
                                    <h4>Technologies</h4>

                                    <div className="experience-technologies">
                                        {experience.technologies.map(technology => {
                                            const TechnologyIcon = technology.icon;

                                            return (
                                                <span
                                                    className="technology-badge"
                                                    key={technology.name}
                                                >
                                                    <TechnologyIcon
                                                        aria-hidden="true"
                                                    />

                                                    <span>{technology.name}</span>
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div>
                                    <h4>Key Contributions</h4>

                                    <ul>
                                        {experience.contributions.map(contribution => (
                                            <li key={contribution}>
                                                {contribution}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
