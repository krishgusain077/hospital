import styles from './SummaryCard.module.css';

export default function SummaryCard({ title, value, description }) {
  return (
    <section aria-label={title} className={styles.card}>
      <p className={styles.label}>{title}</p>
      <p className={styles.value}>{value}</p>
      {description && <p className={styles.description}>{description}</p>}
    </section>
  );
}
