import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../hooks/useGSAP';
import { scrollReveal, staggerAnimation } from '../../utils/gsapAnimations';
import './Certifications.css';

gsap.registerPlugin(ScrollTrigger);

const Certifications = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const certificationsRef = useRef(null);
    const cardsRef = useRef(null);

    const certifications = [
        {
            name: 'MongoDB Certified Associate Developer',
            issuer: 'MongoDB',
            icon: 'https://webimages.mongodb.com/_com_assets/cms/kuzt9r42or1fxvlq2-Meta_Generic.png',
            color: '#00ED64',
            description: 'Professional certification in MongoDB database development',
        },
        {
            name: 'Oracle Apex Cloud',
            issuer: 'Oracle',
            icon: 'https://www.oracle.com/a/ocom/img/social-og-oracle-default.jpg',
            color: '#F80000',
            description: 'Certified in Oracle Application Express cloud development',
        },
        {
            name: 'Java Foundation',
            issuer: 'Oracle',
            icon: 'https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg',
            color: '#007396',
            description: 'Java programming fundamentals and core concepts',
        },
    ];

    // GSAP Animations
    useGSAP(() => {
        if (cardsRef.current) {
            const cards = cardsRef.current.querySelectorAll('.certification-card');

            // Stagger animation for cards
            staggerAnimation(cards, {
                stagger: 0.2,
                y: 80,
                duration: 0.8,
            });

            // 3D tilt effect on hover
            cards.forEach((card) => {
                card.addEventListener('mouseenter', () => {
                    gsap.to(card, {
                        y: -15,
                        boxShadow: '0 25px 50px rgba(102, 126, 234, 0.3)',
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        y: 0,
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });
            });
        }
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
        <section className="certifications section" id="certifications" ref={certificationsRef}>
            <div className="container" ref={ref}>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Certifications
                </motion.h2>

                <motion.p
                    className="certifications-intro"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Professional certifications demonstrating expertise in modern technologies
                </motion.p>

                <motion.div
                    className="certifications-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    ref={cardsRef}
                >
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            className="certification-card glass will-animate"
                            variants={itemVariants}
                            whileHover={{ scale: 1.03 }}
                            style={{ '--cert-color': cert.color }}
                        >
                            <div className="cert-icon-wrapper">
                                <div className="cert-icon-glow"></div>
                                <img
                                    src={cert.icon}
                                    alt={`${cert.name} icon`}
                                    className="cert-icon"
                                    onError={(e) => {
                                        e.target.src = `https://ui-avatars.com/api/?name=${cert.issuer}&size=200&background=667eea&color=fff`;
                                    }}
                                />
                            </div>

                            <div className="cert-content">
                                <h3 className="cert-name">{cert.name}</h3>
                                <p className="cert-issuer">
                                    <i className="bx bx-award"></i>
                                    {cert.issuer}
                                </p>
                                <p className="cert-description">{cert.description}</p>
                            </div>

                            <div className="cert-badge">
                                <i className="bx bxs-certification"></i>
                                <span>Certified</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
