import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './BackgroundMusic.css';

const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        // Auto-play music when component mounts
        const playAudio = async () => {
            try {
                if (audioRef.current) {
                    audioRef.current.volume = 0.3; // Set volume to 30%
                    await audioRef.current.play();
                    setIsPlaying(true);
                }
            } catch (error) {
                console.log('Autoplay prevented, waiting for user interaction');
                // If autoplay is blocked, play on first user interaction
                const playOnInteraction = async () => {
                    try {
                        if (audioRef.current) {
                            await audioRef.current.play();
                            setIsPlaying(true);
                            // Remove listeners after successful play
                            document.removeEventListener('click', playOnInteraction);
                            document.removeEventListener('keydown', playOnInteraction);
                            document.removeEventListener('scroll', playOnInteraction);
                        }
                    } catch (err) {
                        console.log('Play failed:', err);
                    }
                };

                // Listen for any user interaction
                document.addEventListener('click', playOnInteraction, { once: true });
                document.addEventListener('keydown', playOnInteraction, { once: true });
                document.addEventListener('scroll', playOnInteraction, { once: true });
            }
        };

        // Small delay to ensure everything is loaded
        setTimeout(playAudio, 500);
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <div className="background-music-player">
            <audio
                ref={audioRef}
                src="/background-music.mp3"
                loop
                preload="auto"
            />

            <motion.div
                className="music-controls"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
            >
                <motion.button
                    className="music-btn"
                    onClick={togglePlay}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={isPlaying ? 'Pause Music' : 'Play Music'}
                >
                    <i className={`bx ${isPlaying ? 'bx-pause' : 'bx-play'}`}></i>
                </motion.button>

                {isPlaying && (
                    <motion.div
                        className="music-visualizer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default BackgroundMusic;
