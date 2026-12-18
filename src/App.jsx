
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';

import Home from './sections/Home';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

import './App.css';
import './styles/sections.css';

function App()
{
    return (
        <div className="app-shell">
            <AnimatedBackground />

            <div className="app-content">
                <Navbar />

                <main>
                    <Home />
                    <About />
                    <Experience />
                    <Projects />
                    <Contact />
                </main>
            </div>
        </div>
    );
}

export default App;
