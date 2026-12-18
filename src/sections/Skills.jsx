import {
    FiCode,
    FiDatabase,
    FiShare2,
    FiTerminal,
    FiLayers,
    FiCloud,
    FiGitBranch,
    FiMonitor,
    FiServer,
    FiSmartphone,
    FiGlobe
} from 'react-icons/fi';

const skillGroups = [
    {
        title: 'Languages',
        skills: [
            { name: 'C#', icon: FiCode, color: '#9B4F96' },
            { name: 'JavaScript', icon: FiCode, color: '#F7DF1E' },
            { name: 'TypeScript', icon: FiCode, color: '#3178C6' },
            { name: 'SQL', icon: FiDatabase, color: '#E38C00' },
            { name: 'Python', icon: FiTerminal, color: '#3776AB' },
            { name: 'Java', icon: FiCode, color: '#E76F00' },
            { name: 'HTML', icon: FiGlobe, color: '#E34F26' },
            { name: 'CSS', icon: FiCode, color: '#1572B6' },
            { name: 'Razor', icon: FiCode, color: '#A1A1AA' },
            { name: 'R', icon: FiTerminal, color: '#276DC3' }
        ]
    },
    {
        title: 'Frameworks & Databases',
        skills: [
            { name: 'React', icon: FiLayers, color: '#61DAFB' },
            { name: 'ASP.NET MVC', icon: FiServer, color: '#512BD4' },
            { name: 'ASP.NET Web API', icon: FiServer, color: '#512BD4' },
            { name: '.NET Core', icon: FiServer, color: '#512BD4' },
            { name: '.NET MAUI', icon: FiSmartphone, color: '#512BD4' },
            { name: 'REST APIs', icon: FiShare2, color: '#F59E0B' },
            { name: 'Microsoft SQL Server', icon: FiDatabase, color: '#CC2927' },
            { name: 'PostgreSQL', icon: FiDatabase, color: '#4169E1' },
            { name: 'SQLite', icon: FiDatabase, color: '#003B57' },
            { name: 'Relational Database Design', icon: FiLayers, color: '#A1A1AA' }
        ]
    },
    {
        title: 'Tools & Cloud',
        skills: [
            { name: 'Microsoft Azure', icon: FiCloud, color: '#0078D4' },
            { name: 'Git', icon: FiGitBranch, color: '#F05032' },
            { name: 'GitHub', icon: FiGitBranch, color: '#FFFFFF' },
            { name: 'Visual Studio', icon: FiMonitor, color: '#A179DC' },
            { name: 'VS Code', icon: FiMonitor, color: '#007ACC' },
            { name: 'SQL Server Management Studio', icon: FiDatabase, color: '#CC2927' }
        ]
    }
];

function Skills()
{
    return (
        <section
            id="skills"
            className="page-section skills-section"
            aria-labelledby="skills-heading"
        >
            <div className="skills-content">
                <div className="skills-heading">
                    <p className="section-label">WHAT I WORK WITH</p>

                    <h2 id="skills-heading">
                        Technical <span>Skills</span>
                    </h2>

                    <p className="skills-subtitle">
                        Technologies and tools I've worked with throughout
                        my education, projects, and professional experience.
                    </p>
                </div>

                <div className="skills-panels">
                    {skillGroups.map(group => (
                        <div
                            className="skills-panel"
                            key={group.title}
                        >
                            <h3>{group.title}</h3>

                            <div className="skills-list">
                                {group.skills.map(skill => (
                                    <div
                                        className="skill-item"
                                        key={skill.name}
                                    >
                                        <skill.icon
                                            className="skill-icon"
                                            size={32}
                                            color={skill.color}
                                            aria-hidden="true"
                                        />

                                        <span>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
