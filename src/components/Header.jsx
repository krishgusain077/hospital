import styles from './Header.module.css';

const viewMeta = {
  Dashboard: {
    title: 'Operations overview',
    subtitle: 'Monitor billing activity and patient enrollment',
  },
  Sales: {
    title: 'Sales',
    subtitle: 'Review paid billing revenue and transaction counts',
  },
  Transactions: {
    title: 'Transactions',
    subtitle: 'Complete record of all billing transactions',
  },
};

export default function Header({ activeView }) {
  const meta = viewMeta[activeView] || viewMeta.Dashboard;

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{meta.title}</h1>
      <p className={styles.subtitle}>{meta.subtitle}</p>
    </header>
  );
}
