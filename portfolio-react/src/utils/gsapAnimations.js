import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize GSAP with global settings
 */
export const initGSAP = () => {
    // Set default ease
    gsap.defaults({
        ease: 'power3.out',
        duration: 1,
    });

    // Configure ScrollTrigger
    ScrollTrigger.config({
        limitCallbacks: true,
        ignoreMobileResize: true,
    });

    // Refresh ScrollTrigger on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 250);
    });
};

/**
 * Cinematic text reveal animation
 * Characters animate in with 3D rotation and stagger
 */
export const cinematicTextReveal = (element, options = {}) => {
    const {
        stagger = 0.03,
        duration = 1,
        delay = 0,
        ease = 'back.out(1.7)',
        y = 100,
        rotationX = -90,
    } = options;

    const chars = element.querySelectorAll('.char, .word, span');

    return gsap.fromTo(
        chars,
        {
            opacity: 0,
            y,
            rotationX,
            transformOrigin: '0% 50% -50',
        },
        {
            opacity: 1,
            y: 0,
            rotationX: 0,
            stagger,
            duration,
            delay,
            ease,
        }
    );
};

/**
 * Scroll reveal animation
 * Elements fade and slide in when scrolled into view
 */
export const scrollReveal = (element, options = {}) => {
    const {
        trigger = element,
        start = 'top 80%',
        end = 'bottom 20%',
        scrub = false,
        markers = false,
        y = 100,
        x = 0,
        scale = 1,
        rotation = 0,
        stagger = 0,
    } = options;

    return gsap.fromTo(
        element,
        {
            opacity: 0,
            y,
            x,
            scale: scale !== 1 ? 0.8 : 1,
            rotation,
        },
        {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            rotation: 0,
            stagger,
            scrollTrigger: {
                trigger,
                start,
                end,
                scrub,
                markers,
                toggleActions: 'play none none reverse',
            },
        }
    );
};

/**
 * Parallax effect
 * Element moves at different speed than scroll
 */
export const parallax = (element, options = {}) => {
    const {
        speed = 0.5,
        start = 'top bottom',
        end = 'bottom top',
        scrub = 1,
    } = options;

    const movement = -(window.innerHeight * speed);

    return gsap.fromTo(
        element,
        { y: 0 },
        {
            y: movement,
            ease: 'none',
            scrollTrigger: {
                trigger: element,
                start,
                end,
                scrub,
            },
        }
    );
};

/**
 * Magnetic effect
 * Element follows cursor with smooth easing
 */
export const magneticEffect = (element, options = {}) => {
    const { strength = 0.3, ease = 'power3.out', duration = 0.6 } = options;

    const handleMouseMove = (e) => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) * strength;
        const deltaY = (e.clientY - centerY) * strength;

        gsap.to(element, {
            x: deltaX,
            y: deltaY,
            duration,
            ease,
        });
    };

    const handleMouseLeave = () => {
        gsap.to(element, {
            x: 0,
            y: 0,
            duration,
            ease,
        });
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
    };
};

/**
 * Curved path animation
 * Element moves along a bezier curve
 */
export const curvedPath = (element, options = {}) => {
    const {
        path = 'M0,0 Q50,100 100,0',
        duration = 2,
        repeat = -1,
        ease = 'none',
        yoyo = true,
    } = options;

    return gsap.to(element, {
        motionPath: {
            path,
            align: path,
            autoRotate: true,
            alignOrigin: [0.5, 0.5],
        },
        duration,
        repeat,
        yoyo,
        ease,
    });
};

/**
 * Pin section while content animates
 * Section stays fixed while scrolling through content
 */
export const pinSection = (element, options = {}) => {
    const {
        start = 'top top',
        end = '+=100%',
        pin = true,
        scrub = 1,
    } = options;

    return ScrollTrigger.create({
        trigger: element,
        start,
        end,
        pin,
        scrub,
        anticipatePin: 1,
    });
};

/**
 * Horizontal scroll section
 * Content scrolls horizontally on vertical scroll
 */
export const horizontalScroll = (container, options = {}) => {
    const {
        trigger = container,
        start = 'top top',
        end = () => `+=${container.scrollWidth}`,
        scrub = 1,
        pin = true,
    } = options;

    const scrollContent = container.querySelector('.scroll-content');
    const scrollWidth = scrollContent.scrollWidth - container.offsetWidth;

    return gsap.to(scrollContent, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
            trigger,
            start,
            end,
            scrub,
            pin,
            anticipatePin: 1,
        },
    });
};

/**
 * Stagger animation
 * Elements animate in sequence
 */
export const staggerAnimation = (elements, options = {}) => {
    const {
        stagger = 0.1,
        duration = 0.8,
        y = 50,
        opacity = 0,
        ease = 'power3.out',
        delay = 0,
    } = options;

    return gsap.fromTo(
        elements,
        { opacity, y },
        {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease,
            delay,
        }
    );
};

/**
 * 3D card flip animation
 */
export const cardFlip = (element, options = {}) => {
    const {
        trigger = element,
        start = 'top 80%',
        duration = 0.8,
        rotationY = 180,
    } = options;

    return gsap.fromTo(
        element,
        {
            opacity: 0,
            rotationY: -rotationY,
            transformPerspective: 1000,
        },
        {
            opacity: 1,
            rotationY: 0,
            duration,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger,
                start,
                toggleActions: 'play none none reverse',
            },
        }
    );
};

/**
 * Counter animation
 * Animates numbers from 0 to target value
 */
export const counterAnimation = (element, options = {}) => {
    const {
        target = 100,
        duration = 2,
        ease = 'power2.out',
        trigger = element,
        start = 'top 80%',
    } = options;

    const obj = { value: 0 };

    return gsap.to(obj, {
        value: target,
        duration,
        ease,
        onUpdate: () => {
            element.textContent = Math.round(obj.value);
        },
        scrollTrigger: {
            trigger,
            start,
            toggleActions: 'play none none reverse',
        },
    });
};

/**
 * Smooth scroll to element
 */
export const smoothScrollTo = (target, options = {}) => {
    const { duration = 1, ease = 'power3.inOut', offset = 0 } = options;

    return gsap.to(window, {
        duration,
        scrollTo: {
            y: target,
            offsetY: offset,
        },
        ease,
    });
};

/**
 * Page transition animation
 */
export const pageTransition = (element, options = {}) => {
    const { duration = 0.6, ease = 'power3.inOut' } = options;

    const tl = gsap.timeline();

    tl.to(element, {
        opacity: 0,
        y: -50,
        duration: duration / 2,
        ease,
    }).to(element, {
        opacity: 1,
        y: 0,
        duration: duration / 2,
        ease,
    });

    return tl;
};

/**
 * Magnetic cursor follower
 */
export const magneticCursor = (cursor, options = {}) => {
    const { ease = 'power3.out', duration = 0.3 } = options;

    const moveCursor = (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration,
            ease,
        });
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
        window.removeEventListener('mousemove', moveCursor);
    };
};

export default {
    initGSAP,
    cinematicTextReveal,
    scrollReveal,
    parallax,
    magneticEffect,
    curvedPath,
    pinSection,
    horizontalScroll,
    staggerAnimation,
    cardFlip,
    counterAnimation,
    smoothScrollTo,
    pageTransition,
    magneticCursor,
};
