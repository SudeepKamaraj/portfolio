import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../hooks/useGSAP';
import { scrollReveal, magneticEffect, staggerAnimation } from '../../utils/gsapAnimations';
import axios from 'axios';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const contactRef = useRef(null);
    const formRef = useRef(null);
    const infoCardsRef = useRef(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    // GSAP Animations
    useGSAP(() => {
        // Stagger animation for info cards
        if (infoCardsRef.current) {
            const cards = infoCardsRef.current.querySelectorAll('.info-card');
            staggerAnimation(cards, {
                stagger: 0.15,
                y: 50,
                duration: 0.6,
            });
        }

        // Form fields animation
        if (formRef.current) {
            const formGroups = formRef.current.querySelectorAll('.form-group');
            staggerAnimation(formGroups, {
                stagger: 0.1,
                y: 30,
                duration: 0.5,
            });

            // Focus animations for inputs
            const inputs = formRef.current.querySelectorAll('input, textarea');
            inputs.forEach((input) => {
                input.addEventListener('focus', () => {
                    gsap.to(input, {
                        scale: 1.02,
                        boxShadow: '0 0 20px rgba(102, 126, 234, 0.3)',
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });

                input.addEventListener('blur', () => {
                    gsap.to(input, {
                        scale: 1,
                        boxShadow: 'none',
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });
            });
        }

        // Magnetic effect on submit button
        const submitButton = document.querySelector('.contact-form .btn');
        if (submitButton) {
            magneticEffect(submitButton, {
                strength: 0.25,
                ease: 'power3.out',
                duration: 0.5,
            });
        }

        // Hover effects on info cards
        const infoCards = document.querySelectorAll('.info-card');
        infoCards.forEach((card) => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -10,
                    boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        // Success animation
        const celebrateSuccess = () => {
            const button = e.target.querySelector('.btn');
            gsap.timeline()
                .to(button, {
                    scale: 1.2,
                    duration: 0.2,
                    ease: 'back.out(2)',
                })
                .to(button, {
                    scale: 1,
                    duration: 0.2,
                });
        };

        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            setStatus({ type: 'success', message: 'Message sent successfully!' });
            setFormData({ name: '', email: '', message: '' });
            celebrateSuccess();
        } catch (error) {
            setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact section" id="contact" ref={contactRef}>
            <div className="container" ref={ref}>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Get In Touch
                </motion.h2>

                <motion.p
                    className="contact-intro"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Ready to transform your vision into reality? Whether it's a moonshot project 
                    or a technical collaboration, my door is always open.
                </motion.p>

                <div className="contact-container">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        <h3>Contact Information</h3>
                        <div className="info-cards" ref={infoCardsRef}>
                            {[
                                { icon: 'bx-envelope', label: 'Email', value: '23.sudeepk@gmail.com', href: 'mailto:23.sudeepk@gmail.com' },
                                { icon: 'bx-phone', label: 'Phone', value: '+91 7845832799', href: 'tel:+917845832799' },
                                { icon: 'bx-map', label: 'Location', value: 'Karur, Tamilnadu' },
                            ].map((info, index) => (
                                <motion.div
                                    key={index}
                                    className="info-card glass will-animate"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                >
                                    <i className={`bx ${info.icon}`}></i>
                                    <div>
                                        <span className="info-label">{info.label}</span>
                                        {info.href ? (
                                            <a href={info.href} className="info-value">{info.value}</a>
                                        ) : (
                                            <span className="info-value">{info.value}</span>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact-form glass"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        ref={formRef}
                    >
                        <h3>Send a Message</h3>

                        <div className="form-group will-animate">
                            <label htmlFor="name">
                                <i className="bx bx-user"></i>
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="form-group will-animate">
                            <label htmlFor="email">
                                <i className="bx bx-envelope"></i>
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="form-group will-animate">
                            <label htmlFor="message">
                                <i className="bx bx-message-detail"></i>
                                Your Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="6"
                                placeholder="Write your message here..."
                            ></textarea>
                        </div>

                        {status.message && (
                            <motion.div
                                className={`status-message ${status.type}`}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                {status.message}
                            </motion.div>
                        )}

                        <motion.button
                            type="submit"
                            className="btn btn-primary magnetic"
                            disabled={loading}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {loading ? (
                                <>
                                    <i className="bx bx-loader-alt bx-spin"></i>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <i className="bx bx-send"></i>
                                    Send Message
                                </>
                            )}
                        </motion.button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
