"use client";

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import styles from './ProjectSection.module.css';

interface ProjectProps {
    id: string;
    title: string;
    description: string;
    tags: string[];
    imageSrc: string;
    index: number;
    link?: string;
}

export default function ProjectSection({ id, title, description, tags, imageSrc, index, link }: ProjectProps) {
    const isEven = index % 2 === 0;

    return (
        <section id={id} className={`${styles.section} ${!isEven ? styles.reverse : ''}`}>
            <div className={styles.decorativeLine} />

            <div className={styles.container}>
                <motion.div
                    className={styles.textSide}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.projectNumber}>PROJECT_0{index + 1}</span>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.description}>{description}</p>

                    <div className={styles.techTags}>
                        {tags.map((tag) => (
                            <span key={tag} className={styles.tag}>{tag}</span>
                        ))}
                    </div>

                    <div className={styles.ctaWrapper}>
                        {link ? (
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.ctaButton}
                            >
                                View Case Study <ArrowUpRight size={18} />
                            </a>
                        ) : (
                            <button className={styles.ctaButton}>
                                View Case Study <ArrowUpRight size={18} />
                            </button>
                        )}
                    </div>
                </motion.div>

                <motion.div
                    className={styles.imageSide}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className={styles.imageWrapper}>
                        <Image
                            src={imageSrc}
                            alt={title}
                            fill
                            className={styles.image}
                        />
                        <div className={styles.imageOverlay} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
