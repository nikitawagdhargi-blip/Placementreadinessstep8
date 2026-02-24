import { useApp } from '../context/AppContext';

function JobItem({ job }) {
  const { toggleSaveJob } = useApp();
  
  const getScoreClass = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  return (
    <div className="job-item">
      <div className={`job-match-score ${getScoreClass(job.score)}`}>{job.score}</div>
      <div className="job-details">
        <div className="job-title">{job.title}</div>
        <div className="job-company">{job.company}</div>
      </div>
      <div className="job-actions">
        <button className="btn btn-secondary btn-small" onClick={() => toggleSaveJob(job.id)}>
          ★ Saved
        </button>
        <button className="btn btn-primary btn-small" onClick={() => window.open(job.url, '_blank')}>
          Apply
        </button>
      </div>
    </div>
  );
}

export default function Saved() {
  const { jobs } = useApp();
  const saved = jobs.filter(job => job.saved);

  return (
    <div>
      <h2 className="page-title">Saved Jobs</h2>
      <div className="job-list">
        {saved.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">☆</div>
            <p>No saved jobs yet</p>
          </div>
        ) : (
          saved.map(job => <JobItem key={job.id} job={job} />)
        )}
      </div>
    </div>
  );
}
