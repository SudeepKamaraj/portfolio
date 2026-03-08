import { useEffect } from 'react';
import './CatCursor.css';

const CatCursor = () => {
    useEffect(() => {
        // Create custom cursor element
        const cursor = document.createElement('div');
        cursor.className = 'cat-cursor-custom';
        cursor.innerHTML = '<img src="/cat-cursor-small.png" alt="cat" />';
        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;
        let isOverImage = false;

        const moveCursor = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';

            // Check if hovering over image
            const target = e.target;
            const isImage = target.classList.contains('profile-image-modern') ||
                target.closest('.image-wrapper-modern') ||
                target.closest('.about-image');

            if (isImage) {
                cursor.style.opacity = '1';
                document.body.style.cursor = 'none';
                isOverImage = true;
            } else {
                cursor.style.opacity = '0';
                document.body.style.cursor = 'auto';
                isOverImage = false;
            }
        };

        document.addEventListener('mousemove', moveCursor);

        return () => {
            document.removeEventListener('mousemove', moveCursor);
            cursor.remove();
            document.body.style.cursor = 'auto';
        };
    }, []);

    return null;
};

export default CatCursor;
