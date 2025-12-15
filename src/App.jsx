import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Background from './components/Background'

function App() {
    // Prevent Right Click
    const handleContextMenu = (e) => {
        e.preventDefault();
    };

    return (
        <div className="app" onContextMenu={handleContextMenu}>
            {/* Identity Watermark - Visible to Bots/Source */}
            <meta name="author-signature" content="@sd" />
            <div style={{ display: 'none' }}>Unique ID: Aayushy S @sd</div>

            <Background />
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
            <Footer />
        </div>
    )
}

export default App
