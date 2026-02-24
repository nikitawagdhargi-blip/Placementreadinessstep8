import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function Preferences() {
  const { preferences, setPreferences } = useApp();
  const [formData, setFormData] = useState(preferences);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setFormData(preferences);
  }, [preferences]);

  const handleSave = () => {
    setPreferences(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const toggleRemote = () => {
    setFormData(prev => ({ ...prev, remoteOnly: !prev.remoteOnly }));
  };

  return (
    <div>
      <h2 className="page-title">Job Preferences</h2>
      <div className="card">
        <div className="form-group">
          <label className="form-label">Job Title Keywords</label>
          <input 
            type="text" 
            className="form-input" 
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="e.g., Software Engineer, Developer"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Location</label>
          <input 
            type="text" 
            className="form-input" 
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            placeholder="e.g., Remote, New York"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Minimum Match Score</label>
          <input 
            type="number" 
            className="form-input" 
            min="0" 
            max="100" 
            value={formData.minScore}
            onChange={(e) => setFormData({...formData, minScore: parseInt(e.target.value) || 70})}
          />
        </div>
        <div className="toggle-container">
          <div className={`toggle ${formData.remoteOnly ? 'active' : ''}`} onClick={toggleRemote}>
            <div className="toggle-thumb"></div>
          </div>
          <span>Remote Only</span>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          {saved ? 'Saved!' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
}
