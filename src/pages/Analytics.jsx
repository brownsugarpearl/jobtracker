import { Link } from "react-router-dom";
import { useMemo } from "react";
import "../App.css";

function Analytics() {
  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  const stats = useMemo(() => {
    const total = jobs.length;
    const interviews = jobs.filter((job) => job.status === "Interview").length;
    const offers = jobs.filter((job) => job.status === "Offer").length;
    const rejected = jobs.filter((job) => job.status === "Rejected").length;
    const portalCounts = jobs.reduce((acc, job) => {
        acc[job.portal] = (acc[job.portal] || 0) + 1;
        return acc;
        }, {});

    const monthCounts = jobs.reduce((acc, job) => {
  if (!job.date) return acc;

  const month = new Date(job.date).toLocaleString("default", {
    month: "short",
    year: "numeric",
  });

  acc[month] = (acc[month] || 0) + 1;

  return acc;
}, {});

    return {
  total,
  interviews,
  offers,
  rejected,
  portalCounts,
  monthCounts,
  interviewRate: total ? ((interviews / total) * 100).toFixed(1) : 0,
  offerRate: total ? ((offers / total) * 100).toFixed(1) : 0,
};

  }, [jobs]);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>JobTrack</h2>
        <p>Job search dashboard</p>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/">Applications</Link>
          <Link to="/">Interviews</Link>
          <Link to="/analytics">Analytics</Link>
        </nav>
      </aside>

      <main className="main">
        <section className="analytics-page">
          <h1>📊 Analytics</h1>

          <div className="stats">
            <div className="card">
              <p>Total Applications</p>
              <h2>{stats.total}</h2>
            </div>

         
            <div className="card">
              <p>Interview Rate</p>
              <h2>{stats.interviewRate}%</h2>
            </div>

            <div className="card">
              <p>Offer Rate</p>
              <h2>{stats.offerRate}%</h2>
            </div>

            <div className="card rejected">
              <p>Rejected</p>
              <h2>{stats.rejected}</h2>
            </div>
          </div>

             <section className="table-section">
            <h2>🌷 Applications by Portal</h2>

            {Object.entries(stats.portalCounts).length === 0 ? (
                <p className="empty">No portal data yet.</p>
            ) : (
                Object.entries(stats.portalCounts).map(([portal, count]) => (
               <div className="portal-card" key={portal}>
                <div className="portal-header">
                    <span>{portal}</span>
                    <strong>{count}</strong>
                </div>

                <div className="portal-bar">
                    <div
                    className="portal-fill"
                    style={{
                        width: `${(count / stats.total) * 100}%`,
                    }}
                    />
                </div>
                </div>
                ))
            )}
            </section>
            <section className="table-section">
  <h2>🗓️ Applications by Month</h2>

  {Object.entries(stats.monthCounts).length === 0 ? (
    <p className="empty">No monthly data yet.</p>
  ) : (
    Object.entries(stats.monthCounts).map(([month, count]) => (
      <div className="portal-card" key={month}>
        <div className="portal-header">
          <span>{month}</span>
          <strong>{count}</strong>
        </div>

        <div className="portal-bar">
          <div
            className="portal-fill"
            style={{
              width: `${(count / stats.total) * 100}%`,
            }}
          />
        </div>
      </div>
    ))
  )}
</section>
        </section>
      </main>
    </div>
  );
}

export default Analytics;