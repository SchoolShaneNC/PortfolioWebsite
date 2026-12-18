
import { useState } from 'react';

import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';

import Home from './sections/Home';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Skills from './sections/Skills';

import './App.css';
import './styles/sections.css';

function App()
{
    const [activeSection, setActiveSection] = useState('home');

    return (
        <div className="app-shell">
            <AnimatedBackground />

            <div
                className="app-content"
                data-active-section={activeSection}
            >
                <Navbar onActiveSectionChange={setActiveSection} />

                <main>
                    <Home />
                    <About />
                    <Skills />
                    <Experience />
                    <Projects />
                    <Contact />
                </main>
            </div>
        </div>
    );
}

export default App;
