import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function Dashboard() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [applicationGoal, setApplicationGoal] = useState(() => {
  return Number(localStorage.getItem("applicationGoal")) || 100;
});
  const [editIndex, setEditIndex] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [form, setForm] = useState({
    company: "",
    role: "",
    portal: "",
    status: "Applied",
    date: "",
    salary: "",
    location: "",
    notes: "",
    followUpDate: "",

  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);
useEffect(() => {
  localStorage.setItem("applicationGoal", applicationGoal);
}, [applicationGoal]);




 

  const countStatus = (status) => {
    return jobs.filter((job) => job.status === status).length;
  };
const upcomingFollowUps = jobs.filter((job) => job.followUpDate);



const progress = applicationGoal
  ? Math.min((jobs.length / applicationGoal) * 100, 100)
  : 0;
  return (
    <div className="app">
      <aside className="sidebar">
        <h2> JobTrack</h2>
        <p>Job search dashboard</p>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/applications">Applications</Link>
          <Link to="/analytics">Analytics</Link>
        </nav>
      </aside>

      <main className="main">


        <section className="stats">
          <div className="card">
            <p>Total Applications</p>
            <h2>{jobs.length}</h2>
          </div>
          <div className="card applied">
            <p>Applied</p>
            <h2>{countStatus("Applied")}</h2>
          </div>

          <div className="card interview">
            <p>Interviews</p>
            <h2>{countStatus("Interview")}</h2>
          </div>

          <div className="card offer">
            <p>Offers</p>
            <h2>{countStatus("Offer")}</h2>
          </div>

          <div className="card rejected">
            <p>Rejected</p>
            <h2>{countStatus("Rejected")}</h2>
          </div>
        </section>

        <section className="table-section">
  <h2>🎯 Application Goal</h2>
<input
  type="number"
  min="1"
  value={applicationGoal}
  onChange={(e) =>
setApplicationGoal(e.target.value === "" ? "" : Number(e.target.value))
  }
  placeholder="Set Goal"
/>
  <p>
    {jobs.length} / {applicationGoal} Applications
  </p>

  <div className="goal-bar">
    <div
      className="goal-fill"
      style={{ width: `${progress}%` }}
    />
  </div>
</section>

        <section className="table-section">
  <h2>🎀 Upcoming Follow-ups</h2>

  {upcomingFollowUps.length === 0 ? (
    <p className="empty">No follow-ups yet.</p>
  ) : (
    upcomingFollowUps.map((job, index) => (
      <div className="portal-row" key={index}>
        <span>{job.company} - {job.role}</span>
        <strong>{job.followUpDate}</strong>
      </div>
    ))
  )}
</section>

 
      </main>
    </div>
  );
}

export default Dashboard;