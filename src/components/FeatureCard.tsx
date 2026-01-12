import { LucideIcon } from 'lucide-react';
import styles from './FeatureCard.module.css';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
    return (
        <div className={`neon-border ${styles.cardWrapper}`}>
            <div className={styles.card}>
                <div className={styles.iconWrapper}>
                    <Icon size={24} />
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
            </div>
        </div>
    );
}
