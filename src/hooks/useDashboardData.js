import { useState, useEffect } from 'react';

/**
 * Parse CSV text into an array of objects using the first row as headers.
 */
function parseCsv(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map((h) => h.trim().replace(/\r$/, ''));
  return lines.slice(1).map((line) => {
    const values = line.split(',').map((v) => v.trim().replace(/\r$/, ''));
    return Object.fromEntries(headers.map((h, i) => [h, values[i]]));
  });
}

/**
 * Load and derive dashboard metrics from transactions.json and patients.csv.
 * Returns { transactions, metrics, loading, error }.
 */
export function useDashboardData() {
  const [transactions, setTransactions] = useState([]);
  const [activePatients, setActivePatients] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [txRes, patRes] = await Promise.all([
          fetch('/data/transactions.json'),
          fetch('/data/patients.csv'),
        ]);

        if (!txRes.ok) throw new Error(`Failed to load transactions (${txRes.status})`);
        if (!patRes.ok) throw new Error(`Failed to load patients (${patRes.status})`);

        const txData = await txRes.json();
        const patText = await patRes.text();
        const patients = parseCsv(patText);

        if (!cancelled) {
          const activePat = patients.filter((p) => p.patient_status === 'Active').length;
          setTransactions(txData);
          setActivePatients(activePat);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalSales = transactions
    .filter((tx) => tx.status === 'Paid')
    .reduce((sum, tx) => sum + tx.amount_inr, 0);

  const pendingCount = transactions.filter((tx) => tx.status === 'Pending').length;

  return {
    transactions,
    metrics: {
      totalSales,
      activePatients,
      pendingCount,
    },
    loading,
    error,
  };
}
