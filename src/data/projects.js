
const projects = [
    {
        id: 'nhl-betting-app',
        title: 'NHL Betting App',
        shortDescription: 'A hockey analytics and betting application that combines NHL data with statistical analysis and outcome probability calculations.',
        description: 'A full-stack NHL betting application built with .NET MAUI and ASP.NET Web API. The project integrates NHL game, player, and team information through a custom data wrapper, alongside a proprietary odds algorithm for estimating game outcomes and player-stat likelihoods. The API uses ASP.NET Identity and JWT authentication to protect its endpoints.',
        technologies: [
            '.NET MAUI',
            'C#',
            'ASP.NET Web API',
            'SQLite',
            'Azure',
            'ASP.NET Identity',
            'JWT'
        ],
        features: [
            'NHL data integration for live games, player statistics, and team information',
            'Custom odds algorithm for estimating game outcome probabilities',
            'Player-stat likelihood calculations',
            'JWT-authenticated API endpoints'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/BetNHL',
        downloadUrl: null,
        demoUrl: null,
        featured: true
    },
    {
        id: 'movement-unlimited',
        title: 'Movement Unlimited',
        shortDescription: 'A web-based management system designed to digitize client sessions, records, and administrative workflows.',
        description: 'A capstone project developed using ASP.NET MVC and C#. Movement Unlimited provides an internal management and workflow system for organizing client sessions, records, and administrative processes. The project focused on replacing manual processes with a centralized digital solution and handling sensitive client information appropriately.',
        technologies: [
            'C#',
            'ASP.NET MVC',
            'SQLite',
            'Azure'
        ],
        features: [
            'Centralized client session management',
            'Digital record and information management',
            'Workflow and administrative process support',
            'Handling of sensitive client information'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/movement-unlimited-portfolio',
        downloadUrl: null,
        demoUrl: null,
        featured: true
    },
    {
        id: 'deep-space-galactic',
        title: 'Deep Space Galactic',
        shortDescription: 'A C# UWP spaceship shooter game developed using object-oriented programming and a separate game library.',
        description: 'A spaceship shooter game developed in C# using Universal Windows Platform. The solution separates the main game application from a supporting game library, with reusable game objects and an on-screen HUD for displaying gameplay information.',
        technologies: [
            'C#',
            'UWP',
            'XAML',
            '.NET'
        ],
        features: [
            'Spaceship shooter gameplay',
            'Reusable game objects through a supporting class library',
            'HUD displaying score, health, lives, and level'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/DeepSpaceGalactic',
        downloadUrl: null,
        demoUrl: null,
        featured: true
    },
    {
        id: 'calorie-tracker',
        title: 'Calorie Tracker',
        shortDescription: 'An Android application designed to organize daily calorie goals, food entries, and meal tracking.',
        description: 'A Java-based Android application built in Android Studio. The project uses an MVVM structure and a local SQLite database implemented with SQLiteOpenHelper. Its database design organizes daily logs, meals, foods, and food entries while supporting configurable calorie and meal goals.',
        technologies: [
            'Java',
            'Android Studio',
            'Android SDK',
            'SQLite',
            'SQLiteOpenHelper',
            'MVVM'
        ],
        features: [
            'Local SQLite database for organizing food and meal information',
            'Daily log structure with calorie and meal goals',
            'Separate data models and database access layers',
            'MVVM application structure'
        ],
        images: [],
        githubUrl: null,
        downloadUrl: null,
        demoUrl: null,
        featured: false
    },
    {
        id: 'prioritize',
        title: 'Prioritize',
        shortDescription: 'A Java desktop workload planner that helps students organize tasks, deadlines, priorities, and weekly schedules.',
        description: 'Prioritize is a desktop workload management application designed to help students organize assignments, projects, and personal responsibilities. It expands on a traditional to-do list by allowing users to rate task priority and difficulty, estimate completion times, and visualize upcoming deadlines through a colour-coded weekly calendar. Built with Java Swing and an MVC-style architecture, the application also includes local file storage, an animated splash screen, and accessibility-conscious interface design.',
        technologies: [
            'Java',
            'Swing',
            'AWT',
            'MVC',
            'Java File I/O',
            'Multithreading',
            'Eclipse'
        ],
        features: [
            'Create, edit, and delete tasks',
            'Assign priority and difficulty ratings from 1–10',
            'Estimate task completion time',
            'Track deadlines through a weekly calendar',
            'Visualize task urgency using colour coding',
            'Save and load tasks through local file storage',
            'Persistent privacy policy consent',
            'Animated splash screen using Java threading'
        ],
        images: [],
        githubUrl: null,
        downloadUrl: null,
        demoUrl: null,
        featured: false
    },
    {
        id: 'client-server-application',
        title: 'Client Server Application',
        shortDescription: 'A multithreaded Java chat application that supports public messaging and private communication between connected clients.',
        description: 'A Java TCP/IP client-server chat application built with Swing and socket programming. Multiple clients connect to a central server and communicate through public chat or private messages. The server manages connections through individual handler threads, while a dedicated broadcast thread distributes messages. Synchronized collections help manage connected users and shared application state.',
        technologies: [
            'Java',
            'Swing',
            'TCP/IP',
            'Socket Programming',
            'Multithreading',
            'Java I/O'
        ],
        features: [
            'Multithreaded server supporting multiple simultaneous clients',
            'Public messaging and private user-to-user communication',
            'Real-time connected user list',
            'Custom Swing interface with connection status indicators',
            'Configurable TCP ports with file-based persistence',
            'Username validation and server-side message identification',
            'Synchronized collections for thread safety'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/ClientServerApplication',
        downloadUrl: null,
        demoUrl: null,
        featured: false
    },
    {
        id: 'mvc-music-solution',
        title: 'MVC Music Solution',
        shortDescription: 'An MVC-based music collection web application with a relational database and account-related email functionality.',
        description: 'A Music Collection Progressive Web App developed using ASP.NET MVC and C#. The application uses a relational SQLite database to manage music collection information, including musicians, instruments, songs, performances, albums, genres, and users. It also includes automated email functionality for account authorization, password resets, and mass messaging.',
        technologies: [
            'C#',
            'ASP.NET MVC',
            'SQLite',
            'Azure',
            'Progressive Web App'
        ],
        features: [
            'Relational database for music collection information',
            'Create, read, update, and delete operations',
            'Management of musicians, instruments, songs, albums, and genres',
            'Automated account authorization emails',
            'Password reset email functionality',
            'Mass messaging functionality'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/MVC_Music_Solution',
        downloadUrl: null,
        demoUrl: null,
        featured: false
    },
    {
        id: 'crossfire-ncr',
        title: 'Crossfire NCR',
        shortDescription: 'A team-developed non-conformance report management platform for engineering and manufacturing workflows.',
        description: 'A centralized Non-Conformance Report management system designed for engineering and manufacturing environments. Developed by a five-person team in just under one semester, Crossfire NCR aims to replace fragmented spreadsheets and paper-based processes with a structured digital workflow for documenting, tracking, reviewing, and resolving non-conformances.',
        technologies: [],
        features: [
            'Create and track non-conformance reports',
            'Centralized NCR records, corrective actions, and comments',
            'Workflow status visibility from submission through closure',
            'Root cause, containment, corrective, and preventive action documentation',
            'Approval workflows and historical traceability',
            'Organized records to support reviews and audits'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/Crossfire-NCR',
        downloadUrl: null,
        demoUrl: null,
        featured: false
    },
    {
        id: 'shanes-atm',
        title: "Shane's ATM",
        shortDescription: 'A Java application that simulates basic ATM banking operations using object-oriented programming.',
        description: "Shane's ATM is a Java application designed to simulate ATM banking functionality. Developed in Eclipse, the project focuses on modelling bank accounts and organizing banking operations into reusable classes and methods while maintaining structured application logic.",
        technologies: [
            'Java',
            'Object-Oriented Programming',
            'Eclipse',
            'Git',
            'GitHub'
        ],
        features: [
            'ATM banking operation simulation',
            'Bank account modelling',
            'Object-oriented application structure',
            'Reusable classes and methods'
        ],
        images: [],
        githubUrl: 'https://github.com/SchoolShaneNC/ShanesATM',
        downloadUrl: null,
        demoUrl: null,
        featured: false
    }
];

export default projects;
