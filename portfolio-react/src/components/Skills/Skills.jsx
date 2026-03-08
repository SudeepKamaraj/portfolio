import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../hooks/useGSAP';
import { scrollReveal, cardFlip, magneticEffect, staggerAnimation } from '../../utils/gsapAnimations';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const skillsRef = useRef(null);
    const cardsRef = useRef(null);

    // GSAP Animations
    useGSAP(() => {
        // 3D card flip animation on scroll
        if (cardsRef.current) {
            const skillCards = cardsRef.current.querySelectorAll('.skill-card');
            skillCards.forEach((card, index) => {
                cardFlip(card, {
                    trigger: card,
                    start: 'top 85%',
                    duration: 0.8,
                    rotationY: 180,
                });

                // Add magnetic hover effect
                const cleanup = magneticEffect(card, {
                    strength: 0.15,
                    ease: 'power3.out',
                    duration: 0.4,
                });
                return cleanup;
            });
        }

        // Stagger animation for skill categories
        const categories = document.querySelectorAll('.skill-category');
        scrollReveal(categories, {
            stagger: 0.2,
            y: 80,
            scale: 0.9,
            start: 'top 85%',
        });

        // Animated progress bars (if you want to add them)
        const skillCards = document.querySelectorAll('.skill-card');
        skillCards.forEach((card) => {
            gsap.fromTo(
                card,
                { scale: 0, opacity: 0, rotationY: -180 },
                {
                    scale: 1,
                    opacity: 1,
                    rotationY: 0,
                    duration: 0.8,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });

        // Floating animation on hover
        skillCards.forEach((card) => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -15,
                    boxShadow: '0 20px 60px rgba(148, 163, 184, 0.2)',
                    duration: 0.3,
                    ease: 'power2.out',
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                    duration: 0.3,
                    ease: 'power2.out',
                });
            });
        });
    }, []);

    const skills = {
        'Programming Languages': [
            { name: 'C', icon: 'devicon-c-plain colored' },
            { name: 'Java', icon: 'devicon-java-plain colored' },
            { name: 'Python', icon: 'devicon-python-plain colored' },
        ],
        'Web Development': [
            { name: 'HTML', icon: 'bx bxl-html5' },
            { name: 'CSS', icon: 'bx bxl-css3' },
            { name: 'JavaScript', icon: 'bx bxl-javascript' },
            { name: 'React.js', icon: 'bx bxl-react' },
            { name: 'Node.js', icon: 'bx bxl-nodejs' },
            { name: 'Express.js', icon: 'bx bxs-server' },
        ],
        'Tools & Platforms': [
            { name: 'GitHub', icon: 'bx bxl-github' },
            { name: 'VS Code', icon: 'bx bx-code-alt' },
            { name: 'Figma', icon: 'bx bxl-figma' },
            { name: 'Blender', icon: 'bx bx-cube' },
        ],
    };

    return (
        <section className="skills section" id="skills" ref={skillsRef}>
            <div className="container" ref={ref}>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Skills & Expertise
                </motion.h2>

                <motion.p
                    className="skills-intro"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Building digital experiences with modern technologies
                </motion.p>

                <div className="skills-grid stagger-container" ref={cardsRef}>
                    {Object.entries(skills).map(([category, items], categoryIndex) => (
                        <motion.div
                            key={category}
                            className="skill-category glass reveal gsap-3d"
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
                        >
                            <h3 className="category-title">
                                <i className="bx bx-code-curly"></i>
                                {category}
                            </h3>
                            <div className="skills-list">
                                {items.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-card gsap-3d-child magnetic will-animate"
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                                        transition={{
                                            delay: categoryIndex * 0.2 + index * 0.1,
                                            duration: 0.4,
                                        }}
                                        whileHover={{
                                            scale: 1.15,
                                            rotateY: 10,
                                            z: 50,
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <i className={skill.icon}></i>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
