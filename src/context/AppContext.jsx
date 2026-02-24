import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { jobsData as initialJobs } from '../data/jobs';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [jobs, setJobs] = useLocalStorage('jobTrackerJobs', initialJobs);
  const [preferences, setPreferences] = useLocalStorage('jobTrackerPreferences', {
    title: '',
    location: '',
    minScore: 70,
    remoteOnly: false
  });
  const [digest, setDigest] = useLocalStorage('jobTrackerDigest', null);
  const [testStatus, setTestStatus] = useLocalStorage('jobTrackerTestStatus', {});

  const toggleSaveJob = useCallback((jobId) => {
    setJobs(prevJobs => 
      prevJobs.map(job => 
        job.id === jobId ? { ...job, saved: !job.saved } : job
      )
    );
  }, [setJobs]);

  const updateJobStatus = useCallback((jobId, status) => {
    setJobs(prevJobs => 
      prevJobs.map(job => 
        job.id === jobId ? { ...job, status } : job
      )
    );
  }, [setJobs]);

  const generateDigest = useCallback(() => {
    const today = new Date().toDateString();
    const topJobs = [...jobs]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    
    const newDigest = { date: today, jobs: topJobs };
    setDigest(newDigest);
    return newDigest;
  }, [jobs, setDigest]);

  const toggleTestItem = useCallback((testId) => {
    setTestStatus(prev => ({
      ...prev,
      [testId]: !prev[testId]
    }));
  }, [setTestStatus]);

  const resetTestStatus = useCallback(() => {
    setTestStatus({});
  }, [setTestStatus]);

  const areAllTestsPassed = useCallback(() => {
    const { testItems } = require('../data/jobs');
    return testItems.every(item => testStatus[item.id] === true);
  }, [testStatus]);

  const getPassedCount = useCallback(() => {
    const { testItems } = require('../data/jobs');
    return testItems.filter(item => testStatus[item.id]).length;
  }, [testStatus]);

  const value = {
    jobs,
    preferences,
    setPreferences,
    digest,
    generateDigest,
    toggleSaveJob,
    updateJobStatus,
    testStatus,
    toggleTestItem,
    resetTestStatus,
    areAllTestsPassed,
    getPassedCount
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
