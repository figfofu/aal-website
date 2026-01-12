"use client";

import Link from 'next/link';
import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <Sparkles className={styles.logoIcon} size={28} />
                    <span>AIoT Lab</span>
                </Link>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                    className={styles.menuButton}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <ul className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
                    <li>
                        <Link href="#" className={styles.link}>Home</Link>
                    </li>
                    <li>
                        <Link href="#products" className={styles.link}>Products</Link>
                    </li>
                    <li>
                        <Link href="#about" className={styles.link}>About</Link>
                    </li>
                    <li>
                        <Link href="#contact" className={styles.link}>Contact</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
