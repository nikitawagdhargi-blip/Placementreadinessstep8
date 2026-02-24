import { useState } from 'react';
import { useApp } from '../context/AppContext';

function JobItem({ job }) {
  const { toggleSaveJob, updateJobStatus } = useApp();
  
  const getScoreClass = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const statuses = ['', 'applied', 'interview', 'offer', 'rejected'];

  return (
    <div className="job-item">
      <div className={`job-match-score ${getScoreClass(job.score)}`}>{job.score}</div>
      <div className="job-details">
        <div className="job-title">{job.title}</div>
        <div className="job-company">{job.company}</div>
      </div>
      <div className="job-actions">
        <select 
          className="form-input" 
          style={{ width: 'auto', padding: '8px 12px', fontSize: '13px' }}
          value={job.status}
          onChange={(e) => updateJobStatus(job.id, e.target.value)}
        >
          <option value="">No Status</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
        <button className="btn btn-secondary btn-small" onClick={() => toggleSaveJob(job.id)}>
          {job.saved ? '★ Saved' : '☆ Save'}
        </button>
      </div>
    </div>
  );
}

export default function Status() {
  const { jobs } = useApp();
  const [currentStatusFilter, setCurrentStatusFilter] = useState('all');

  let filtered = jobs;

  if (currentStatusFilter !== 'all') {
    filtered = filtered.filter(job => job.status === currentStatusFilter);
  } else {
    filtered = filtered.filter(job => job.status !== '');
  }

  return (
    <div>
      <h2 className="page-title">Application Status</h2>
      <div className="filter-bar">
        <button 
          className={`filter-btn ${currentStatusFilter === 'all' ? 'active' : ''}`}
          onClick={() => setCurrentStatusFilter('all')}
        >
          All Status
        </button>
        <button 
          className={`filter-btn ${currentStatusFilter === 'applied' ? 'active' : ''}`}
          onClick={() => setCurrentStatusFilter('applied')}
        >
          Applied
        </button>
        <button 
          className={`filter-btn ${currentStatusFilter === 'interview' ? 'active' : ''}`}
          onClick={() => setCurrentStatusFilter('interview')}
        >
          Interview
        </button>
        <button 
          className={`filter-btn ${currentStatusFilter === 'offer' ? 'active' : ''}`}
          onClick={() => setCurrentStatusFilter('offer')}
        >
          Offer
        </button>
        <button 
          className={`filter-btn ${currentStatusFilter === 'rejected' ? 'active' : ''}`}
          onClick={() => setCurrentStatusFilter('rejected')}
        >
          Rejected
        </button>
      </div>
      <div className="job-list">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <p>No jobs with this status</p>
          </div>
        ) : (
          filtered.map(job => <JobItem key={job.id} job={job} />)
        )}
      </div>
    </div>
  );
}
