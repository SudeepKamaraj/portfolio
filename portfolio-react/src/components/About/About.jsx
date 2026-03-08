import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../hooks/useGSAP';
import { scrollReveal, parallax, cardFlip, staggerAnimation } from '../../utils/gsapAnimations';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const SkillBubbles = () => {
    const skills = [
        { name: 'React', color: 'var(--text-primary)' },
        { name: 'Node.js', color: 'var(--text-secondary)' },
        { name: 'MongoDB', color: 'var(--primary-color)' },
        { name: 'GSAP', color: 'var(--text-primary)' },
        { name: 'CSS3', color: 'var(--text-secondary)' },
        { name: 'JS', color: 'var(--primary-color)' },
        { name: 'Git', color: 'var(--text-primary)' },
        { name: 'Express', color: 'var(--text-secondary)' }
    ];

    const [activeBubbles, setActiveBubbles] = useState(skills.map((s, i) => ({ ...s, id: i, x: Math.random() * 70 + 15, y: Math.random() * 60 + 20 })));

    const popBubble = (id) => {
        setActiveBubbles(prev => prev.filter(b => b.id !== id));
        setTimeout(() => {
            const skill = skills.find(s => skills.indexOf(s) === id % skills.length);
            setActiveBubbles(prev => [...prev, { ...skill, id: Date.now(), x: Math.random() * 70 + 15, y: Math.random() * 60 + 20 }]);
        }, 2000);
    };

    return (
        <div className="skill-bubbles-container glass reveal">
            <h4><i className="bx bx-joystick"></i> Skill Pop Game</h4>
            <div className="bubbles-area">
                <AnimatePresence>
                    {activeBubbles.map((bubble) => (
                        <motion.div
                            key={bubble.id}
                            className="skill-bubble hover-jelly"
                            initial={{ scale: 0 }}
                            animate={{ 
                                scale: 1,
                                x: [0, (Math.random() - 0.5) * 30, 0],
                                y: [0, (Math.random() - 0.5) * 30, 0]
                            }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ 
                                scale: { type: 'spring', damping: 10 },
                                x: { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
                                y: { duration: 2 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }
                            }}
                            style={{ 
                                border: `2px solid ${bubble.color}`,
                                color: bubble.color,
                                left: `${bubble.x}%`,
                                top: `${bubble.y}%`
                            }}
                            onClick={() => popBubble(bubble.id)}
                            whileHover={{ scale: 1.2, boxShadow: `0 0 15px ${bubble.color}` }}
                        >
                            {bubble.name}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

const About = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const aboutRef = useRef(null);
    const timelineRef = useRef(null);
    const cardsRef = useRef(null);

    // GSAP Animations
    useGSAP(() => {
        // Scroll reveal for cards
        if (cardsRef.current) {
            const cards = cardsRef.current.querySelectorAll('.about-text-card, .education-card, .stat-card');
            scrollReveal(cards, {
                stagger: 0.2,
                y: 80,
                start: 'top 85%',
            });
        }

        // Horizontal scroll for timeline (optional - can be enabled)
        if (timelineRef.current) {
            const timelineItems = timelineRef.current.querySelectorAll('.timeline-item');
            staggerAnimation(timelineItems, {
                stagger: 0.15,
                y: 50,
                duration: 0.8,
            });
        }

        // Floating badges animation with curved paths
        const badges = document.querySelectorAll('.floating-badge');
        badges.forEach((badge, index) => {
            gsap.to(badge, {
                y: '+=20',
                rotation: '+=5',
                duration: 2 + index * 0.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
        });
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <section className="about section" id="about" ref={aboutRef}>
            <div className="container" ref={ref}>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    About Me
                </motion.h2>

                <motion.div
                    className="about-container-no-image"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    ref={cardsRef}
                >
                    <div className="about-content-full">
                        <div className="about-main-grid">
                            <motion.div className="about-text-card glass reveal" variants={itemVariants}>
                                <h3>
                                    <i className="bx bx-user-circle"></i>
                                    Who I Am
                                </h3>
                                <p>
                                    A results-driven Full Stack Engineer with a specialization in the 
                                    MERN stack and creative WebGL development. I bridge the gap between 
                                    complex backend architecture and intuitive frontend design, 
                                    transforming conceptual ideas into production-ready digital solutions.
                                </p>
                                <p>
                                    Driven by a passion for algorithmic efficiency and human-centered 
                                    design, I specialize in building high-performance applications 
                                    that don't just work—they provide an exceptional user journey.
                                </p>
                            </motion.div>
                        </div>

                        <motion.div className="stats-grid reveal" variants={itemVariants}>
                            {[
                                { number: '5+', label: 'Projects', icon: 'bx-briefcase' },
                                { number: '8+', label: 'Skills', icon: 'bx-code-alt' },
                                { number: '3+', label: 'Certifications', icon: 'bxs-certification' },
                            ].map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="stat-card glass hover-jelly"
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <i className={`bx ${stat.icon}`}></i>
                                    <span className="stat-num">{stat.number}</span>
                                    <span className="stat-label">{stat.label}</span>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div 
                            className="education-path-section"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h3 className="path-title">
                                <i className="bx bxs-graduation"></i>
                                Education Path
                            </h3>
                            <div className="path-container">
                                <svg className="roadmap-svg" viewBox="0 0 1000 200" preserveAspectRatio="none">
                                    {/* Simplified Road Path */}
                                    <motion.path
                                        className="road-bg-path"
                                        d="M 0 100 Q 250 20, 500 100 T 1000 100"
                                        fill="none"
                                        strokeWidth="30"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                    {/* Simple Animated Center Line */}
                                    <motion.path
                                        className="road-line-simple road-line-path"
                                        d="M 0 100 Q 250 20, 500 100 T 1000 100"
                                        fill="none"
                                        strokeWidth="2"
                                        strokeDasharray="10, 15"
                                        initial={{ pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </svg>
                                {[
                                    {
                                        degree: 'B.E. Computer Science And Engineering',
                                        school: 'Kongu Engineering College',
                                        date: '2023 – 2027',
                                        icon: 'bx-code-alt',
                                        pos: { left: '20%', top: '35%' }
                                    },
                                    {
                                        degree: 'Class 12th',
                                        school: 'Bharani Park Matriculation',
                                        date: '2023',
                                        icon: 'bx-book-open',
                                        pos: { left: '50%', top: '50%' }
                                    },
                                    {
                                        degree: 'Class 10th',
                                        school: 'Bharani Park Matriculation',
                                        date: '2021',
                                        icon: 'bx-pencil',
                                        pos: { left: '80%', top: '65%' }
                                    },
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="path-item-simple"
                                        style={{ 
                                            left: item.pos.left,
                                            top: item.pos.top
                                        }}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                                    >
                                        <div className="node-simple">
                                            <i className={`bx ${item.icon}`}></i>
                                        </div>
                                        <div className="card-simple">
                                            <h4>{item.degree}</h4>
                                            <span className="school-simple">{item.school}</span>
                                            <span className="date-simple">{item.date}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <div className="about-secondary-grid">
                            <SkillBubbles />
                            {/* Stats moved here or kept elsewhere */}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
