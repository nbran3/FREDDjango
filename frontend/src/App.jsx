import { useEffect, useState } from 'react';

function App() {
  const [latest, setLatest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLatestPoint = async () => {
      try {
        const response = await fetch('/api/econindicators/');
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        if (!Array.isArray(data) || data.length === 0) {
          setLatest(null);
          return;
        }
        setLatest(data[data.length - 1]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestPoint();
  }, []);

  return (
    <main className="app-shell">
      <section className="card">
        <h1>FRED Dashboard</h1>
        <p className="subtitle">Most recent economic datapoint</p>

        {loading && <p>Loading latest data…</p>}
        {error && <p className="error">Error: {error}</p>}

        {latest && (
          <div className="stats-grid">
            <div className="stat">
              <span className="label">Date</span>
              <span className="value">{latest.date}</span>
            </div>
            <div className="stat">
              <span className="label">GDP</span>
              <span className="value">{latest.gdp_value}</span>
            </div>
            <div className="stat">
              <span className="label">Unemployment</span>
              <span className="value">{latest.unemployment_rate ?? 'N/A'}</span>
            </div>
            <div className="stat">
              <span className="label">Inflation</span>
              <span className="value">{latest.inflation_rate ?? 'N/A'}</span>
            </div>
            <div className="stat">
              <span className="label">Consumer Confidence</span>
              <span className="value">{latest.consumer_confidence ?? 'N/A'}</span>
            </div>
          </div>
        )}

        {!loading && !error && !latest && (
          <p>No data available yet. Add some datapoints to your API and refresh.</p>
        )}
      </section>
    </main>
  );
}

export default App;
