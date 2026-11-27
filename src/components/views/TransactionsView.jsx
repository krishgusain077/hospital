import { useState } from 'react';
import TransactionTable from '../TransactionTable.jsx';
import { useDashboardData } from '../../hooks/useDashboardData.js';
import styles from './TransactionsView.module.css';

const STATUS_FILTERS = ['All', 'Paid', 'Pending', 'Refunded'];

export default function TransactionsView() {
  const { transactions, loading, error } = useDashboardData();
  const [activeFilter, setActiveFilter] = useState('All');

  if (loading) {
    return <p className={styles.loadingMsg}>Loading transactions…</p>;
  }

  if (error) {
    return <p className={styles.errorMsg}>Error loading data: {error}</p>;
  }

  const filtered =
    activeFilter === 'All'
      ? transactions
      : transactions.filter((tx) => tx.status === activeFilter);

  return (
    <div className={styles.view}>
      <div className={styles.controls}>
        <span className={styles.filterLabel}>Filter by status:</span>
        <div className={styles.filterGroup} role="group" aria-label="Filter transactions by status">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
              className={`${styles.filterBtn}${activeFilter === f ? ' ' + styles.activeFilter : ''}`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className={styles.resultCount}>
          {filtered.length} record{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <TransactionTable
        transactions={filtered}
        caption={`Transactions — ${activeFilter}`}
      />
    </div>
  );
}
