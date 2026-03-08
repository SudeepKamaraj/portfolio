import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initGSAP } from './utils/gsapAnimations';
import Hero from './components/Hero/Hero';
import Navigation from './components/Navigation/Navigation';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import Contact from './components/Contact/Contact';
import Ribbons from './components/Ribbons/Ribbons';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import BackgroundMusic from './components/BackgroundMusic/BackgroundMusic';
import PageLoader from './components/PageLoader/PageLoader';
import CatCursor from './components/CatCursor/CatCursor';
import './App.css';
import './styles/gsap-animations.css';
import './styles/cartoon-animations.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Initialize GSAP with global settings
    initGSAP();

    // Simulate loading
    setTimeout(() => setLoading(false), 2000);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            className="loader-container"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="loader"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="loader-gradient"></div>
            </motion.div>
            <motion.p
              className="loader-text"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Loading Experience...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CatCursor />
            <ScrollProgress />
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}>
              <Ribbons
                colors={["#FC8EAC"]}
                baseSpring={0.03}
                baseFriction={0.9}
                baseThickness={30}
                offsetFactor={0.05}
                maxAge={500}
                pointCount={50}
                speedMultiplier={0.6}
                enableFade={false}
                enableShaderEffect={false}
                effectAmplitude={2}
              />
            </div>
            <Navigation toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
            <BackgroundMusic />

            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Certifications />
              <Contact />
            </main>

            <footer className="footer">
              <div className="container">
                <motion.div
                  className="footer-content"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="footer-text">
                    © 2025 SUDEEP K. Crafted with React & Passion
                  </p>
                  <div className="footer-social">
                    <motion.a
                      href="https://github.com/SudeepKamaraj"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className="bx bxl-github"></i>
                    </motion.a>
                    <motion.a
                      href="https://www.linkedin.com/in/sudeepkamaraj"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className="bx bxl-linkedin"></i>
                    </motion.a>
                    <motion.a
                      href="https://leetcode.com/u/SUDEEP_K/"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className="bx bx-code-alt"></i>
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
