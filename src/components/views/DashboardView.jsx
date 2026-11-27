import SummaryCard from '../SummaryCard.jsx';
import TransactionTable from '../TransactionTable.jsx';
import { useDashboardData } from '../../hooks/useDashboardData.js';
import { formatINR } from '../../utils/format.js';
import styles from './DashboardView.module.css';

export default function DashboardView() {
  const { transactions, metrics, loading, error } = useDashboardData();

  if (loading) {
    return <p className={styles.loadingMsg}>Loading dashboard data…</p>;
  }

  if (error) {
    return <p className={styles.errorMsg}>Error loading data: {error}</p>;
  }

  return (
    <div className={styles.view}>
      <div className={styles.cardsGrid}>
        <SummaryCard
          title="Total Sales"
          value={formatINR(metrics.totalSales)}
          description="Paid billing revenue"
        />
        <SummaryCard
          title="Active Patients"
          value={metrics.activePatients}
          description="Current patient records"
        />
        <SummaryCard
          title="Pending Transactions"
          value={metrics.pendingCount}
          description="Require follow-up"
        />
      </div>

      <section className={styles.section} aria-labelledby="recent-tx-heading">
        <h2 id="recent-tx-heading" className={styles.sectionTitle}>
          Recent transactions
        </h2>
        <TransactionTable
          transactions={transactions}
          caption="Recent transactions"
          limit={10}
        />
      </section>
    </div>
  );
}
