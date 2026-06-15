import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Applications() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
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

  const resetForm = () => {
    setForm({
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
    setEditIndex(null);
    setShowMore(false);
  };

  const saveJob = (e) => {
    e.preventDefault();

    if (!form.company || !form.role || !form.portal || !form.date) {
      alert("Please fill in company, role, portal, and date.");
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
    setShowMore(true);
  };

  const deleteJob = (index) => {
    if (window.confirm("Delete this application?")) {
      setJobs(jobs.filter((_, i) => i !== index));
      resetForm();
    }
  };

  const exportCSV = () => {
    const headers = [
      "Company",
      "Role",
      "Portal",
      "Status",
      "Date Applied",
      "Follow Up",
      "Salary",
      "Location",
      "Notes",
    ];

    const rows = jobs.map((job) => [
      job.company,
      job.role,
      job.portal,
      job.status,
      job.date,
      job.followUpDate,
      job.salary,
      job.location,
      job.notes,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((item) => `"${item || ""}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "jobtrack-applications.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>JobTrack</h2>
        <p>Job search dashboard</p>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/applications">Applications</Link>
          <Link to="/">Interviews</Link>
          <Link to="/analytics">Analytics</Link>
        </nav>
      </aside>

      <main className="main">
        <section className="form-section">
          <h2>{editIndex !== null ? "♡ Edit Application" : "♡ Add New Application"}</h2>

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

            <button
              type="button"
              className="more-btn"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "♡ Hide Details" : "♡ More Details"}
            </button>

            {showMore && (
              <div className="details-grid">
                <input
                  type="text"
                  placeholder="Salary"
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                />

                <input
                  type="text"
                  placeholder="Location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />

                <textarea
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />

                <input
                  type="date"
                  value={form.followUpDate}
                  onChange={(e) =>
                    setForm({ ...form, followUpDate: e.target.value })
                  }
                />
              </div>
            )}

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

          <button type="button" className="export-btn" onClick={exportCSV}>
            Export CSV
          </button>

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
                <th>Follow Up</th>
                <th>Salary</th>
                <th>Location</th>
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
                    <td>{job.followUpDate || "-"}</td>
                    <td>{job.salary || "-"}</td>
                    <td>{job.location || "-"}</td>
                    <td className="actions-cell">
                      <button className="edit-btn" onClick={() => editJob(index)}>
                        Edit
                      </button>

                      <button className="delete-btn" onClick={() => deleteJob(index)}>
                        Delete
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

export default Applications;