import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Custom hook for GSAP animations in React
 * Provides automatic cleanup and context management
 * @param {Function} callback - Animation function to execute
 * @param {Array} dependencies - Dependencies array for re-running animations
 */

export const useGSAP = (callback, dependencies = []) => {
    const contextRef = useRef();

    useLayoutEffect(() => {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            // Disable GSAP animations if user prefers reduced motion
            gsap.globalTimeline.clear();
            return;
        }

        // Create GSAP context for automatic cleanup
        contextRef.current = gsap.context(() => {
            callback(gsap);
        });

        return () => {
            // Cleanup on unmount
            contextRef.current?.revert();
        };
    }, dependencies);

    return contextRef;
};

/**
 * Hook for scroll-triggered animations
 * @param {Function} callback - Animation function with ScrollTrigger
 * @param {Array} dependencies - Dependencies array
 */
export const useScrollTrigger = (callback, dependencies = []) => {
    return useGSAP((gsap) => {
        callback(gsap);
    }, dependencies);
};

export default useGSAP;
