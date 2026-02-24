import { useState } from 'react';
import { useApp } from '../context/AppContext';

function JobItem({ job, showStatus = false }) {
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
        <div className="job-title">
          {job.title}
          {showStatus && job.status && <span className="status-badge">{job.status}</span>}
        </div>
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

export default function Jobs() {
  const { jobs, preferences } = useApp();
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');

  let filtered = jobs;

  if (showOnlyMatches) {
    filtered = filtered.filter(job => job.score >= preferences.minScore);
  }

  if (currentFilter === 'saved') {
    filtered = filtered.filter(job => job.saved);
  } else if (currentFilter === 'applied') {
    filtered = filtered.filter(job => job.status === 'applied');
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 className="page-title">Available Jobs</h2>
        <div className="toggle-container">
          <div 
            className={`toggle ${showOnlyMatches ? 'active' : ''}`} 
            onClick={() => setShowOnlyMatches(!showOnlyMatches)}
          >
            <div className="toggle-thumb"></div>
          </div>
          <span>Show only matches</span>
        </div>
      </div>
      <div className="filter-bar">
        <button 
          className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
          onClick={() => setCurrentFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-btn ${currentFilter === 'saved' ? 'active' : ''}`}
          onClick={() => setCurrentFilter('saved')}
        >
          Saved
        </button>
        <button 
          className={`filter-btn ${currentFilter === 'applied' ? 'active' : ''}`}
          onClick={() => setCurrentFilter('applied')}
        >
          Applied
        </button>
      </div>
      <div className="job-list">
        {filtered.map(job => <JobItem key={job.id} job={job} showStatus={true} />)}
      </div>
    </div>
  );
}
