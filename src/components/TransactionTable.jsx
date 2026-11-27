import StatusBadge from './StatusBadge.jsx';
import { formatINR, formatDate } from '../utils/format.js';
import styles from './TransactionTable.module.css';

export default function TransactionTable({ transactions, caption, limit }) {
  const rows = limit ? transactions.slice(0, limit) : transactions;

  return (
    <div
      className={styles.tableWrapper}
      tabIndex={0}
      role="region"
      aria-label={caption || 'Transaction list'}
    >
      <table className={styles.table}>
        {caption && <caption className={styles.caption}>{caption}</caption>}
        <thead>
          <tr>
            <th scope="col">Transaction ID</th>
            <th scope="col">Date</th>
            <th scope="col">Patient Ref</th>
            <th scope="col">Service</th>
            <th scope="col" className={styles.amountCell}>Amount (INR)</th>
            <th scope="col">Status</th>
            <th scope="col">Payment Method</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7}>
                <p className={styles.emptyState}>No transactions found.</p>
              </td>
            </tr>
          ) : (
            rows.map((tx) => (
              <tr key={tx.transaction_id}>
                <td className={styles.txId}>{tx.transaction_id}</td>
                <td>{formatDate(tx.date)}</td>
                <td className={styles.patientRef}>{tx.patient_ref}</td>
                <td>{tx.service}</td>
                <td className={styles.amountCell}>{formatINR(tx.amount_inr)}</td>
                <td><StatusBadge status={tx.status} /></td>
                <td>{tx.payment_method}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
