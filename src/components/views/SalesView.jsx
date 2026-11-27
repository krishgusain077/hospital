import SummaryCard from '../SummaryCard.jsx';
import TransactionTable from '../TransactionTable.jsx';
import { useDashboardData } from '../../hooks/useDashboardData.js';
import { formatINR } from '../../utils/format.js';
import styles from './SalesView.module.css';

export default function SalesView() {
  const { transactions, metrics, loading, error } = useDashboardData();

  if (loading) {
    return <p className={styles.loadingMsg}>Loading sales data…</p>;
  }

  if (error) {
    return <p className={styles.errorMsg}>Error loading data: {error}</p>;
  }

  const paidTransactions = transactions.filter((tx) => tx.status === 'Paid');

  return (
    <div className={styles.view}>
      <div className={styles.totalsRow}>
        <SummaryCard
          title="Total Paid Revenue"
          value={formatINR(metrics.totalSales)}
          description="Sum of all paid transactions"
        />
        <SummaryCard
          title="Paid Transactions"
          value={paidTransactions.length}
          description="Count of completed payments"
        />
      </div>

      <section className={styles.section} aria-labelledby="paid-tx-heading">
        <h2 id="paid-tx-heading" className={styles.sectionTitle}>
          Paid transactions
        </h2>
        <TransactionTable
          transactions={paidTransactions}
          caption="Paid transactions"
        />
      </section>
    </div>
  );
}
