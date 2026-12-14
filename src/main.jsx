import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import markup from './original-markup.html?raw';
import questions from './data/questions.json';
import explanations from './data/explanations.json';
import examSets from './data/exam-sets.json';
import { initializeStudyApp } from './original-app.js';
import './style.css';

function App() {
  const initialized = useRef(false);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    initializeStudyApp(questions, explanations, examSets);
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}

createRoot(document.getElementById('root')).render(<App />);
