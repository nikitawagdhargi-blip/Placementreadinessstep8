export const jobsData = [
  { id: 1, title: 'Senior Software Engineer', company: 'TechCorp', score: 95, saved: true, status: 'applied', url: '#' },
  { id: 2, title: 'Full Stack Developer', company: 'StartupXYZ', score: 88, saved: true, status: 'interview', url: '#' },
  { id: 3, title: 'Frontend Engineer', company: 'DesignHub', score: 82, saved: false, status: '', url: '#' },
  { id: 4, title: 'Backend Developer', company: 'DataSystems', score: 78, saved: true, status: '', url: '#' },
  { id: 5, title: 'React Developer', company: 'WebSolutions', score: 75, saved: false, status: 'applied', url: '#' },
  { id: 6, title: 'Node.js Engineer', company: 'CloudTech', score: 72, saved: false, status: '', url: '#' },
  { id: 7, title: 'JavaScript Developer', company: 'AppWorks', score: 68, saved: true, status: '', url: '#' },
  { id: 8, title: 'UI Engineer', company: 'PixelPerfect', score: 65, saved: false, status: 'rejected', url: '#' },
  { id: 9, title: 'Web Developer', company: 'DigitalAgency', score: 58, saved: false, status: '', url: '#' },
  { id: 10, title: 'Software Intern', company: 'LearnTech', score: 45, saved: false, status: '', url: '#' }
];

export const testItems = [
  {
    id: 'test-1',
    text: 'Preferences persist after refresh',
    tooltip: 'How to test: Set preferences, refresh page, verify they remain'
  },
  {
    id: 'test-2',
    text: 'Match score calculates correctly',
    tooltip: 'How to test: Verify job match scores display accurately'
  },
  {
    id: 'test-3',
    text: '"Show only matches" toggle works',
    tooltip: 'How to test: Toggle switch, verify only matching jobs show'
  },
  {
    id: 'test-4',
    text: 'Save job persists after refresh',
    tooltip: 'How to test: Save a job, refresh page, verify it stays saved'
  },
  {
    id: 'test-5',
    text: 'Apply opens in new tab',
    tooltip: 'How to test: Click Apply button, verify it opens in new tab'
  },
  {
    id: 'test-6',
    text: 'Status update persists after refresh',
    tooltip: 'How to test: Update job status, refresh, verify it persists'
  },
  {
    id: 'test-7',
    text: 'Status filter works correctly',
    tooltip: 'How to test: Click status filters, verify correct jobs show'
  },
  {
    id: 'test-8',
    text: 'Digest generates top 10 by score',
    tooltip: 'How to test: Generate digest, verify top 10 highest scores'
  },
  {
    id: 'test-9',
    text: 'Digest persists for the day',
    tooltip: 'How to test: Generate digest, refresh, verify it remains today'
  },
  {
    id: 'test-10',
    text: 'No console errors on main pages',
    tooltip: 'How to test: Open browser console, navigate pages, check for errors'
  }
];
