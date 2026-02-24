import { testItems } from '../data/jobs';
import { useApp } from '../context/AppContext';

function ChecklistItem({ item, isChecked, onToggle }) {
  return (
    <div className={`checklist-item ${isChecked ? 'checked' : ''}`}>
      <div 
        className={`custom-checkbox ${isChecked ? 'checked' : ''}`} 
        onClick={() => onToggle(item.id)}
      ></div>
      <span className="checklist-text">{item.text}</span>
      <div className="tooltip-container">
        <button className="tooltip-trigger">How to test</button>
        <div className="tooltip-content">{item.tooltip}</div>
      </div>
    </div>
  );
}

export default function TestChecklist() {
  const { testStatus, toggleTestItem, resetTestStatus, getPassedCount } = useApp();
  
  const passedCount = getPassedCount();
  const totalCount = testItems.length;
  const allPassed = passedCount === totalCount;

  return (
    <div>
      <div className="test-header">
        <h2>Built-In Test Checklist</h2>
        <div className="test-summary">
          <span className={`test-warning ${allPassed ? 'hidden' : ''}`}>
            <span>⚠️</span>
            Resolve all issues before shipping.
          </span>
          <div className={`test-counter ${allPassed ? 'complete' : ''}`}>
            Tests Passed: {passedCount} / {totalCount}
          </div>
        </div>
      </div>
      <div className="checklist-container">
        {testItems.map(item => (
          <ChecklistItem 
            key={item.id}
            item={item}
            isChecked={testStatus[item.id] || false}
            onToggle={toggleTestItem}
          />
        ))}
      </div>
      <button className="btn btn-secondary reset-btn" onClick={resetTestStatus}>
        Reset Test Status
      </button>
    </div>
  );
}
