import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editIndex, setEditIndex] = useState(null);

const [form, setForm] = useState({
  company: "",
  role: "",
  portal: "",
  status: "Applied",
  date: "",
  salary: "",
  location: "",
  jobUrl: "",
  notes: "",

});

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const resetForm = () => {
      setForm({
        company: "",
        role: "",
        portal: "",
        status: "Applied",
        date: "",
        salary: "",
        location: "",
        jobUrl: "",
        notes: "",
      });
          setEditIndex(null);
  };

  const saveJob = (e) => {
    e.preventDefault();

    if (!form.company || !form.role || !form.portal || !form.date) {
      alert("Please fill in all fields.");
      return;
    }

    if (editIndex !== null) {
      const updatedJobs = [...jobs];
      updatedJobs[editIndex] = form;
      setJobs(updatedJobs);
    } else {
      setJobs([...jobs, form]);
    }

    resetForm();
  };

  const editJob = (index) => {
    setForm(jobs[index]);
    setEditIndex(index);
  };

  const deleteJob = (index) => {
    if (window.confirm("Delete this application?")) {
      setJobs(jobs.filter((_, i) => i !== index));
      resetForm();
    }
  };

  const countStatus = (status) => {
    return jobs.filter((job) => job.status === status).length;
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🐥 JobTrack</h2>
        <p>Job search dashboard</p>

        <nav>
          <a>Dashboard</a>
          <a>Applications</a>
          <a>Interviews</a>
          <a>Analytics</a>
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

        <section className="form-section">
          <h2>{editIndex !== null ? "Edit Application" : "Add New Application"}</h2>

          <form onSubmit={saveJob}>
            <input
              type="text"
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />

            <input
              type="text"
              placeholder="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />

            <select
              value={form.portal}
              onChange={(e) => setForm({ ...form, portal: e.target.value })}
            >
              <option value="">Select Portal</option>
              <option>LinkedIn</option>
              <option>JobStreet</option>
              <option>MyCareersFuture</option>
              <option>Indeed</option>
              <option>Glints</option>
              <option>Google Careers</option>
              <option>Company Website</option>
              <option>Referral</option>
              <option>Recruiter</option>
              <option>Other</option>
            </select>

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>

            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <input
              type="text"
              placeholder="Salary e.g. $4,000"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
            />

            <input
              type="text"
              placeholder="Location e.g. Singapore"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />

            <input
              type="url"
              placeholder="Job URL"
              value={form.jobUrl}
              onChange={(e) => setForm({ ...form, jobUrl: e.target.value })}
            />

            <textarea
                placeholder="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />

            <button type="submit">
              {editIndex !== null ? "Save Changes" : "+ Add"}
            </button>

            {editIndex !== null && (
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="table-section">
          <h2>Recent Applications</h2>

          <div className="table-controls">
            <input
              type="text"
              placeholder="🔍 Search company or role"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
          </div>

          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Job Portal</th>
                <th>Status</th>
                <th>Date Applied</th>
                <th>Salary</th>
                <th>Location</th>
                <th>Link</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {jobs
                .filter((job) => {
                  const matchesSearch =
                    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    job.role.toLowerCase().includes(searchTerm.toLowerCase());

                  const matchesStatus =
                    statusFilter === "All" || job.status === statusFilter;

                  return matchesSearch && matchesStatus;
                })
                .map((job, index) => (
                  <tr key={index}>
                    <td>{job.company}</td>
                    <td>{job.role}</td>
                    <td>{job.portal}</td>
                    <td>
                      <span className={`badge ${job.status.toLowerCase()}-badge`}>
                        {job.status}
                      </span>
                    </td>
                    <td>{job.date}</td>
                    <td>{job.salary || "-"}</td>
                    <td>{job.location || "-"}</td>
                    <td>
                      {job.jobUrl ? (
                        <a href={job.jobUrl} target="_blank" rel="noreferrer">
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      <button className="edit-btn" onClick={() => editJob(index)}>
                        ✏️ Edit
                      </button>

                      <button className="delete-btn" onClick={() => deleteJob(index)}>
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {jobs.length === 0 && <p className="empty">No applications added yet.</p>}
        </section>
      </main>
    </div>
  );
}

export default App;