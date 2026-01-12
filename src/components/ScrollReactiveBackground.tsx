"use client";

import { useEffect, useRef } from 'react';
import styles from './ScrollReactiveBackground.module.css';

export default function ScrollReactiveBackground() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const scrollY = window.scrollY;
            const scrollPercent = scrollY / (document.documentElement.scrollHeight - window.innerHeight);

            // Update CSS variables for scroll-based animations
            containerRef.current.style.setProperty('--scroll-y', `${scrollY}px`);
            containerRef.current.style.setProperty('--scroll-percent', `${scrollPercent}`);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial call

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={containerRef} className={styles.background}>
            {/* Flowing Waves - AI Data Stream */}
            <div className={styles.wave1}></div>
            <div className={styles.wave2}></div>
            <div className={styles.wave3}></div>

            {/* Neural Network Lines */}
            <div className={styles.neuralLines}>
                <svg className={styles.neuralSvg} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
                    {/* Diagonal connections */}
                    <line x1="10%" y1="20%" x2="30%" y2="40%" className={styles.neuralLine} strokeDasharray="5,10" />
                    <line x1="30%" y1="40%" x2="50%" y2="30%" className={styles.neuralLine} strokeDasharray="8,12" />
                    <line x1="50%" y1="30%" x2="70%" y2="50%" className={styles.neuralLine} strokeDasharray="6,8" />
                    <line x1="70%" y1="50%" x2="90%" y2="35%" className={styles.neuralLine} strokeDasharray="10,15" />

                    {/* Cross connections */}
                    <line x1="20%" y1="60%" x2="40%" y2="70%" className={styles.neuralLine} strokeDasharray="7,10" />
                    <line x1="40%" y1="70%" x2="60%" y2="65%" className={styles.neuralLine} strokeDasharray="5,8" />
                    <line x1="60%" y1="65%" x2="80%" y2="75%" className={styles.neuralLine} strokeDasharray="9,12" />

                    {/* Vertical connections */}
                    <line x1="15%" y1="15%" x2="15%" y2="85%" className={styles.neuralLine} strokeDasharray="12,20" />
                    <line x1="85%" y1="15%" x2="85%" y2="85%" className={styles.neuralLine} strokeDasharray="10,18" />
                </svg>
            </div>

            {/* Gradient Orbs - Soft AI Glow */}
            <div className={styles.orb1}></div>
            <div className={styles.orb2}></div>
            <div className={styles.orb3}></div>

            {/* Subtle Noise Texture */}
            <div className={styles.noise}></div>
        </div>
    );
}
