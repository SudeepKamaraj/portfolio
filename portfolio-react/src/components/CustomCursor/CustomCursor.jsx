import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '../../hooks/useGSAP';
import './CustomCursor.css';

const CustomCursor = () => {
    const cursorDotRef = useRef(null);
    const cursorOutlineRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });

    useGSAP(() => {
        // Smooth cursor movement with GSAP
        const moveCursor = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };

            gsap.to(cursorDotRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power3.out',
            });

            gsap.to(cursorOutlineRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
                ease: 'power3.out',
            });
        };

        // Cursor state changes
        const handleMouseEnter = (e) => {
            const target = e.target;

            // Check if hovering over interactive elements
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.classList.contains('magnetic') ||
                target.classList.contains('btn') ||
                target.closest('.magnetic') ||
                target.closest('.btn')
            ) {
                gsap.to(cursorOutlineRef.current, {
                    scale: 1.5,
                    duration: 0.3,
                    ease: 'power2.out',
                });
                gsap.to(cursorDotRef.current, {
                    scale: 0.5,
                    duration: 0.3,
                    ease: 'power2.out',
                });
                cursorOutlineRef.current.classList.add('pointer');
            }
        };

        const handleMouseLeave = () => {
            gsap.to(cursorOutlineRef.current, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
            });
            gsap.to(cursorDotRef.current, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
            });
            cursorOutlineRef.current.classList.remove('pointer');
        };

        // Click animation
        const handleMouseDown = () => {
            gsap.to([cursorDotRef.current, cursorOutlineRef.current], {
                scale: 0.8,
                duration: 0.1,
                ease: 'power2.out',
            });
        };

        const handleMouseUp = () => {
            gsap.to(cursorDotRef.current, {
                scale: 1,
                duration: 0.2,
                ease: 'back.out(2)',
            });
            gsap.to(cursorOutlineRef.current, {
                scale: 1,
                duration: 0.2,
                ease: 'back.out(2)',
            });
        };

        // Event listeners
        window.addEventListener('mousemove', moveCursor);
        document.addEventListener('mouseenter', handleMouseEnter, true);
        document.addEventListener('mouseleave', handleMouseLeave, true);
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            document.removeEventListener('mouseenter', handleMouseEnter, true);
            document.removeEventListener('mouseleave', handleMouseLeave, true);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    return (
        <>
            <div
                ref={cursorDotRef}
                className="cursor-dot"
                style={{
                    position: 'fixed',
                    pointerEvents: 'none',
                    zIndex: 9999,
                }}
            />
            <div
                ref={cursorOutlineRef}
                className="cursor-outline"
                style={{
                    position: 'fixed',
                    pointerEvents: 'none',
                    zIndex: 9998,
                }}
            />
        </>
    );
};

export default CustomCursor;
