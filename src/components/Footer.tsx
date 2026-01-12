import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h4>AI Studio</h4>
                        <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
                            Pioneering the future of artificial intelligence with friendly, powerful web tools.
                        </p>
                    </div>
                    <div className={styles.column}>
                        <h4>Product</h4>
                        <ul className={styles.links}>
                            <li><Link href="#" className={styles.link}>Features</Link></li>
                            <li><Link href="#" className={styles.link}>Showcase</Link></li>
                            <li><Link href="#" className={styles.link}>Pricing</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Company</h4>
                        <ul className={styles.links}>
                            <li><Link href="#" className={styles.link}>About</Link></li>
                            <li><Link href="#" className={styles.link}>Blog</Link></li>
                            <li><Link href="#" className={styles.link}>Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.copyright}>
                    © {new Date().getFullYear()} AI Studio. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
