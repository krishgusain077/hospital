import styles from './StatusBadge.module.css';

const statusClass = {
  Paid: styles.paid,
  Pending: styles.pending,
  Refunded: styles.refunded,
};

export default function StatusBadge({ status }) {
  return (
    <span className={`${styles.badge} ${statusClass[status] || ''}`}>
      {status}
    </span>
  );
}
