import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../hooks/useGSAP';
import { scrollReveal, parallax, magneticEffect } from '../../utils/gsapAnimations';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const projectsRef = useRef(null);
    const cardsRef = useRef(null);

    // GSAP Animations
    useGSAP(() => {
        // Scroll reveal for project cards with different directions
        if (cardsRef.current) {
            const cards = cardsRef.current.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
                // Alternate slide directions
                const direction = index % 2 === 0 ? -100 : 100;

                gsap.fromTo(
                    card,
                    {
                        opacity: 0,
                        x: direction,
                        rotationY: index % 2 === 0 ? -20 : 20,
                    },
                    {
                        opacity: 1,
                        x: 0,
                        rotationY: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );

                // 3D tilt effect on hover
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = (y - centerY) / 15;
                    const rotateY = (centerX - x) / 15;

                    gsap.to(card, {
                        rotationX: rotateX,
                        rotationY: rotateY,
                        transformPerspective: 1000,
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        rotationX: 0,
                        rotationY: 0,
                        duration: 0.5,
                        ease: 'power2.out',
                    });
                });

                // Magnetic effect on buttons
                const button = card.querySelector('.btn');
                if (button) {
                    magneticEffect(button, {
                        strength: 0.2,
                        ease: 'power3.out',
                        duration: 0.4,
                    });
                }
            });
        }

        // Parallax effect on project icons
        const icons = document.querySelectorAll('.project-icon');
        icons.forEach((icon) => {
            gsap.to(icon, {
                y: '-20',
                scrollTrigger: {
                    trigger: icon,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                },
            });
        });

        // Animated tech tags
        const techTags = document.querySelectorAll('.tech-tag');
        techTags.forEach((tag, index) => {
            gsap.fromTo(
                tag,
                { opacity: 0, scale: 0, rotation: -10 },
                {
                    opacity: 1,
                    scale: 1,
                    rotation: 0,
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: tag,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });
    }, []);

    const projects = [
        {
            title: 'Intelligent LMS Eco-system',
            description: 'An AI-enhanced learning platform featuring personalized pedagogical paths, automated PDF certification, and real-time student performance analytics.',
            tech: ['MERN Stack', 'Node.js', 'AuthX', 'PDFKit'],
            icon: 'bxs-graduation',
            github: 'https://github.com/SudeepKamaraj',
        },
        {
            title: 'Predictive Finance Dashboard',
            description: 'A high-performance financial analytics platform engineered with real-time data visualization and scalable architecture for comprehensive asset management.',
            tech: ['React.js', 'Express', 'D3.js', 'NoSQL'],
            icon: 'bx-dollar-circle',
            github: 'https://github.com/SudeepKamaraj',
        },
        {
            title: 'Geospatial Logistics Engine',
            description: 'A precise, location-aware fare estimation engine integrated with Google Maps APIs and secure OAuth for modern ride-hailing logistics.',
            tech: ['Python', 'Flask', 'Google Maps API', 'IoT'],
            icon: 'bxs-taxi',
            github: 'https://github.com/SudeepKamaraj',
        },
    ];

    return (
        <section className="projects section" id="work" ref={projectsRef}>
            <div className="container" ref={ref}>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Projects & Achievements
                </motion.h2>

                <div className="projects-grid" ref={cardsRef}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-card glass gsap-3d will-animate"
                            initial={{ opacity: 0, y: 50, rotateY: -20 }}
                            animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                        >
                            <div className="project-icon parallax-layer">
                                <i className={`bx ${project.icon}`}></i>
                            </div>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-tech">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-tag will-animate">{tech}</span>
                                ))}
                            </div>
                            <div className="project-links">
                                <motion.a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary magnetic"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <i className="bx bxl-github"></i>
                                    GitHub
                                </motion.a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
