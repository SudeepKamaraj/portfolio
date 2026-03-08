import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navigation.css';

const Navigation = ({ toggleTheme, isDarkMode }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            // Threshold for showing the name in navbar (increased for smoother hand-off)
            setScrolled(window.scrollY > 200); 

            // Update active section based on scroll position
            const sections = ['home', 'about', 'skills', 'work', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Work', href: '#work' },
        { name: 'Contact', href: '#contact' },
    ];

    const menuVariants = {
        closed: {
            opacity: 0,
            x: '100%',
            transition: {
                staggerChildren: 0.05,
                staggerDirection: -1,
            },
        },
        open: {
            opacity: 1,
            x: 0,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        closed: { opacity: 0, x: 50 },
        open: { opacity: 1, x: 0 },
    };

    return (
        <motion.nav
            className={`navigation ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="nav-container">
                <motion.a
                    href="#home"
                    className="nav-logo"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                        opacity: scrolled ? 1 : 0, 
                        x: scrolled ? 0 : -20,
                        pointerEvents: scrolled ? 'auto' : 'none'
                    }}
                    transition={{ duration: 0.4 }}
                >
                    <img src="/images.png" alt="Logo" className="nav-logo-img" />
                </motion.a>

                {/* Desktop Menu */}
                <ul className="nav-menu desktop-menu">
                    {navItems.map((item, index) => (
                        <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <a
                                href={item.href}
                                className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''
                                    }`}
                            >
                                {item.name}
                                {activeSection === item.href.slice(1) && (
                                    <motion.div
                                        className="active-indicator"
                                        layoutId="activeIndicator"
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </a>
                        </motion.li>
                    ))}
                </ul>

                {/* Theme Toggle */}
                <motion.button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Toggle Theme"
                >
                    <i className={`bx ${isDarkMode ? 'bx-sun' : 'bx-moon'}`}></i>
                </motion.button>

                {/* Mobile Menu Toggle */}
                <motion.button
                    className="menu-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    whileTap={{ scale: 0.9 }}
                >
                    <motion.div
                        className="hamburger"
                        animate={mobileMenuOpen ? 'open' : 'closed'}
                    >
                        <motion.span
                            variants={{
                                closed: { rotate: 0, y: 0 },
                                open: { rotate: 45, y: 8 },
                            }}
                        />
                        <motion.span
                            variants={{
                                closed: { opacity: 1 },
                                open: { opacity: 0 },
                            }}
                        />
                        <motion.span
                            variants={{
                                closed: { rotate: 0, y: 0 },
                                open: { rotate: -45, y: -8 },
                            }}
                        />
                    </motion.div>
                </motion.button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            className="mobile-menu"
                            variants={menuVariants}
                            initial="closed"
                            animate="open"
                            exit="closed"
                        >
                            <ul className="mobile-menu-list">
                                {navItems.map((item) => (
                                    <motion.li key={item.name} variants={itemVariants}>
                                        <a
                                            href={item.href}
                                            className={`mobile-nav-link ${activeSection === item.href.slice(1) ? 'active' : ''
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {item.name}
                                        </a>
                                    </motion.li>
                                ))}
                                {/* Mobile Theme Toggle */}
                                <motion.li variants={itemVariants} className="mobile-theme-toggle-li">
                                    <button
                                        className="mobile-theme-toggle"
                                        onClick={toggleTheme}
                                    >
                                        <i className={`bx ${isDarkMode ? 'bx-sun' : 'bx-moon'}`}></i>
                                        <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                                    </button>
                                </motion.li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
};

export default Navigation;
