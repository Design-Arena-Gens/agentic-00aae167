'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';

const fragments = [
  {
    id: 'fragment-1',
    heading: 'Astral Static',
    body: 'Late-night transmissions stitched together from half-remembered dreams and subway overhearings.'
  },
  {
    id: 'fragment-2',
    heading: 'Venn of Wonder',
    body: 'Where cosmic awe overlaps with the mundane ritual of watering plants and whispering to them.'
  },
  {
    id: 'fragment-3',
    heading: 'Orbiting Tangents',
    body: 'Ideas sling-shot past the obvious, picking up stardust and trivia before looping back.'
  }
];

const badges = ['oddly soothing', 'mostly true', 'chronically curious', 'zero SEO'];

const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 18 } }
};

export default function Page() {
  return (
    <main className={styles.hero}>
      <div className={styles.gradient} aria-hidden="true" />
      <div className={styles.ripple} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />

      <motion.section
        className={styles.content}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.span className={styles.kicker} variants={itemVariants}>
          ramblings // nightly broadcast
        </motion.span>
        <motion.h1 className={styles.title} variants={itemVariants}>
          Whispered worlds for the quietly curious.
        </motion.h1>
        <motion.p className={styles.description} variants={itemVariants}>
          Collecting slippery thoughts before they evaporate—tuning a dial between wonder and chaos,
          then bottling the static for anyone awake enough to listen.
        </motion.p>

        <motion.div className={styles.badges} variants={itemVariants}>
          {badges.map((badge) => (
            <motion.span
              key={badge}
              className={styles.badge}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: badges.indexOf(badge) * 0.08 + 0.4, duration: 0.6 }}
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>

        <motion.div className={styles.ctaGroup} variants={itemVariants}>
          <a className={styles.primaryCta} href="#latest">
            Listen to the Static
          </a>
          <a className={styles.secondaryCta} href="#tangent">
            Read the Latest Tangent
          </a>
        </motion.div>
      </motion.section>

      <motion.aside
        className={styles.stream}
        initial={{ x: 120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ ease: 'easeOut', duration: 1 }}
      >
        {fragments.map((fragment, index) => (
          <motion.article
            key={fragment.id}
            className={styles.fragment}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.25, duration: 0.9, ease: 'easeOut' }}
          >
            <header>
              <span className={styles.fragmentIndex}>{String(index + 1).padStart(2, '0')}</span>
              <h2>{fragment.heading}</h2>
            </header>
            <p>{fragment.body}</p>
          </motion.article>
        ))}
      </motion.aside>
    </main>
  );
}
