import { testItems } from '../data/jobs';
import { useApp } from '../context/AppContext';

export default function Ship() {
  const { areAllTestsPassed, testStatus, getPassedCount } = useApp();
  
  const allPassed = areAllTestsPassed();
  const passedCount = getPassedCount();

  return (
    <div className={`ship-container ${allPassed ? 'unlocked' : 'locked'}`}>
      <div className="ship-icon">{allPassed ? '🚀' : '🔒'}</div>
      <h2 className="ship-title">
        {allPassed ? 'Ready to Ship!' : 'Shipping Locked'}
      </h2>
      <p className="ship-message">
        {allPassed 
          ? 'All tests have passed. Your application is ready for deployment.'
          : `Complete all tests before shipping. (${passedCount}/${testItems.length} completed)`
        }
      </p>
      <div className="ship-progress">
        {testItems.map((item) => (
          <div 
            key={item.id} 
            className={`progress-dot ${testStatus[item.id] ? 'completed' : ''}`}
          ></div>
        ))}
      </div>
      <button className="btn btn-primary ship-btn" disabled={!allPassed}>
        {allPassed ? 'Ship Application' : 'Complete Tests First'}
      </button>
    </div>
  );
}
