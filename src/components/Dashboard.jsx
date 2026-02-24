import { useApp } from '../context/AppContext';

function JobItem({ job, showStatus = false }) {
  const { toggleSaveJob } = useApp();
  
  const getScoreClass = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const statusBadge = showStatus && job.status ? 
    `<span class="status-badge">${job.status}</span>` : '';

  return (
    <div className="job-item">
      <div className={`job-match-score ${getScoreClass(job.score)}`}>{job.score}</div>
      <div className="job-details">
        <div className="job-title">{job.title} <span dangerouslySetInnerHTML={{ __html: statusBadge }} /></div>
        <div className="job-company">{job.company}</div>
      </div>
      <div className="job-actions">
        <button className="btn btn-secondary btn-small" onClick={() => toggleSaveJob(job.id)}>
          {job.saved ? '★ Saved' : '☆ Save'}
        </button>
        <button className="btn btn-primary btn-small" onClick={() => window.open(job.url, '_blank')}>
          Apply
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { jobs, preferences } = useApp();
  
  const totalJobs = jobs.length;
  const matchedJobs = jobs.filter(j => j.score >= preferences.minScore).length;
  const savedJobs = jobs.filter(j => j.saved).length;
  const appliedJobs = jobs.filter(j => j.status === 'applied').length;
  
  const recentMatches = jobs
    .filter(job => job.score >= preferences.minScore)
    .slice(0, 3);

  return (
    <div>
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-value">{totalJobs}</div>
          <div className="stat-label">Total Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{matchedJobs}</div>
          <div className="stat-label">Matched Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{savedJobs}</div>
          <div className="stat-label">Saved Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{appliedJobs}</div>
          <div className="stat-label">Applied</div>
        </div>
      </div>
      <h3 className="section-title">Recent Matches</h3>
      <div className="job-list">
        {recentMatches.map(job => <JobItem key={job.id} job={job} />)}
      </div>
    </div>
  );
}
