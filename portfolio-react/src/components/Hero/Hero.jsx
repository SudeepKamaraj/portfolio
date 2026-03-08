import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../hooks/useGSAP';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const imageRef = useRef(null);
    const imageContainerRef = useRef(null);

    // GSAP Animations
    useGSAP(() => {
        // Image reveal animation
        if (imageContainerRef.current && imageRef.current) {
            // Let CSS handle the pop animation
            
            // 3D tilt on mouse move - reduced sensitivity
            const handleMouseMove = (e) => {
                const rect = imageContainerRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                gsap.to(imageRef.current, {
                    rotationY: x / 50,
                    rotationX: -y / 50,
                    duration: 0.8,
                    ease: 'power2.out',
                });
            };

            const handleMouseLeave = () => {
                gsap.to(imageRef.current, {
                    rotationY: 0,
                    rotationX: 0,
                    duration: 1.2, // Increased from 0.8
                    ease: 'elastic.out(1, 0.5)',
                });
            };

            imageContainerRef.current.addEventListener('mousemove', handleMouseMove);
            imageContainerRef.current.addEventListener('mouseleave', handleMouseLeave);

            return () => {
                if (imageContainerRef.current) {
                    imageContainerRef.current.removeEventListener('mousemove', handleMouseMove);
                    imageContainerRef.current.removeEventListener('mouseleave', handleMouseLeave);
                }
            };
        }

        // Title animation
        if (titleRef.current) {
            const chars = titleRef.current.querySelectorAll('.char');
            gsap.from(chars, {
                opacity: 0,
                y: 100,
                rotationX: -90,
                stagger: 0.03,
                duration: 0.8,
                delay: 0.5,
                ease: 'back.out(1.7)',
            });
        }

        // Typewriter effect
        if (subtitleRef.current) {
            const text = 'Full Stack Developer';
            let index = 0;
            subtitleRef.current.textContent = '';

            const typeInterval = setInterval(() => {
                if (index < text.length) {
                    subtitleRef.current.textContent += text[index];
                    index++;
                } else {
                    clearInterval(typeInterval);
                }
            }, 80);

            return () => clearInterval(typeInterval);
        }

        // Scroll-based animations with matchMedia for responsiveness
        if (heroRef.current && titleRef.current) {
            const mm = gsap.matchMedia();

            mm.add({
                desktop: "(min-width: 1101px)",
                mobile: "(max-width: 1100px)"
            }, (context) => {
                const { desktop } = context.conditions;
                
                // Main hero title merge effect
                gsap.to(titleRef.current, {
                    x: desktop ? '-5vw' : '-25vw', 
                    y: desktop ? '-20vh' : '-45vh',
                    scale: 0.1,
                    opacity: 0,
                    filter: 'blur(10px)',
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: 'top top',
                        end: '40% top',
                        scrub: 1,
                    },
                });

                // Content parallax
                const otherHeroContent = heroRef.current.querySelectorAll('.hero-subtitle-modern, .hero-description-modern, .hero-stats-modern, .hero-cta, .hero-image-section');
                gsap.to(otherHeroContent, {
                    opacity: 0,
                    y: -50,
                    stagger: 0.05,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: 'top top',
                        end: '50% top',
                        scrub: 1,
                    },
                });

                return () => mm.revert();
            });
        }
    }, []);

    // Rotating text effect for roles
    useEffect(() => {
        if (subtitleRef.current) {
            const roles = ['Full Stack Engineer', 'Creative Technologist', 'UI/UX Specialist'];
            let currentIndex = 0;

            const rotateText = () => {
                if (subtitleRef.current) {
                    subtitleRef.current.style.opacity = '0';

                    setTimeout(() => {
                        currentIndex = (currentIndex + 1) % roles.length;
                        if (subtitleRef.current) {
                            subtitleRef.current.textContent = roles[currentIndex];
                            subtitleRef.current.style.opacity = '1';
                        }
                    }, 500);
                }
            };

            const interval = setInterval(rotateText, 3000);

            return () => clearInterval(interval);
        }
    }, []);

    return (
        <section className="hero-modern" id="home" ref={heroRef}>
            <div className="hero-grid">
                {/* Left Content */}
                <div className="hero-content-modern">

                    <h1 className="hero-title-modern" ref={titleRef}>
                        {'SUDEEP K'.split('').map((char, index) => (
                            <span 
                                key={index} 
                                className="char char-pop"
                                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        ))}
                    </h1>

                    <div className="subtitle-container">
                        <h2 className="hero-subtitle-modern">
                            <span ref={subtitleRef} className="typewriter wave-text"></span>
                            <motion.span
                                className="cursor-blink"
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                            >
                                |
                            </motion.span>
                        </h2>
                    </div>

                    <motion.p
                        className="hero-description-modern"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                    >
                        Building scalable digital ecosystems with a focus on high-performance 
                        <br />
                        architecture and seamless user experiences across the MERN stack.
                    </motion.p>

                    <div className="hero-stats-modern"
                    >
                        {[
                            { num: '5+', label: 'Projects' },
                            { num: '8+', label: 'Tech Stack' },
                            { num: '100%', label: 'Dedication' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                className="stat-modern animate-pop"
                                whileHover={{ y: -5, scale: 1.05 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.4 + i * 0.1, duration: 0.8 }}
                                style={{ animationDelay: `${1.4 + i * 0.1}s` }}
                            >
                                <span className="stat-num">{stat.num}</span>
                                <span className="stat-label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                    >
                        <motion.a
                            href="#contact"
                            className="btn-modern btn-primary-modern"
                            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 0, 110, 0.4)' }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>Let's Connect</span>
                            <i className="bx bx-right-arrow-alt"></i>
                        </motion.a>
                        <motion.a
                            href="#work"
                            className="btn-modern btn-secondary-modern"
                            whileHover={{ scale: 1.05, borderColor: '#00F5FF' }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>View Projects</span>
                            <i className="bx bx-briefcase"></i>
                        </motion.a>
                    </motion.div>
                </div>

                {/* Right Image */}
                <div className="hero-image-section">
                    <div className="image-container-modern" ref={imageContainerRef}>
                        <div className="image-wrapper-modern photo-pop animate-simple-float" ref={imageRef}>
                            <div className="image-glow-modern"></div>
                            <img
                                src="/profile.jpg"
                                alt="Sudeep K - Full Stack Developer"
                                className="profile-image-modern"
                            />
                            <div className="image-border-modern"></div>
                        </div>
                    </div>
                </div>


            </div>
        </section>
    );
};

export default Hero;
