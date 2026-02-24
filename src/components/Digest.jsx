import { useApp } from '../context/AppContext';

function JobItem({ job, index }) {
  const getScoreClass = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  return (
    <div className="job-item">
      <div style={{ 
        width: '32px', 
        height: '32px', 
        background: 'var(--primary)', 
        color: 'white', 
        borderRadius: '50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        fontWeight: 700, 
        flexShrink: 0 
      }}>
        {index + 1}
      </div>
      <div className={`job-match-score ${getScoreClass(job.score)}`}>{job.score}</div>
      <div className="job-details">
        <div className="job-title">{job.title}</div>
        <div className="job-company">{job.company}</div>
      </div>
    </div>
  );
}

export default function Digest() {
  const { digest, generateDigest } = useApp();

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div>
      <div className="digest-header">
        <h2 className="page-title">Daily Digest</h2>
        <span className="digest-date">{today}</span>
      </div>
      <div className="card" style={{ marginBottom: '20px' }}>
        <p style={{ color: 'var(--gray-600)', marginBottom: '16px' }}>
          Top 10 job matches based on your preferences
        </p>
        <button className="btn btn-primary" onClick={generateDigest}>
          Generate Digest
        </button>
      </div>
      <div className="job-list">
        {!digest ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <p>Click "Generate Digest" to see today's top matches</p>
          </div>
        ) : (
          digest.jobs.map((job, index) => <JobItem key={job.id} job={job} index={index} />)
        )}
      </div>
    </div>
  );
}
