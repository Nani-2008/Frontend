import React, { useState, useEffect } from 'react';
import Header from './Components/Header.jsx';
import LoginPage from './Components/Pages/LoginPage.jsx';
import HomePage from "./Components/Pages/HomePage.jsx";
import ComplaintPage from './Components/Pages/ComplaintPage.jsx';
import TrackPage from './Components/Pages/TrackPage.jsx';
import { translations } from './Data/translations.js';
import DashboardPage from './Components/Pages/DashboardPage.jsx';

const PRASHANSA = () => {
  const [language, setLanguage] = useState('eng');
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    role: 'victim',
    location: '',
    incidentType: '',
    incidentDate: '',
    incidentTime: '',
    description: '',
    incidentLocation: '',
    videoFile: null
  });
  const [caseId, setCaseId] = useState(null);
  const [complaints, setComplaints] = useState([
    { id: 'CASE-2026-001', date: '2026-01-15', type: 'Physical Violence', status: 'verified', description: 'Initial report filed' },
    { id: 'CASE-2026-002', date: '2026-01-18', type: 'Emotional Abuse', status: 'pending', description: 'Under review' }
  ]);

  const t = translations[language];

  const generateCaseId = () => {
    const id = `CASE-2026-${String(Math.floor(Math.random() * 10000)).padStart(6, '0')}`;
    setCaseId(id);
    return id;
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    const newCaseId = generateCaseId();
    const newComplaint = {
      id: newCaseId,
      date: new Date().toISOString().split('T')[0],
      type: formData.incidentType,
      status: 'pending',
      description: formData.description.substring(0, 50) + '...'
    };
    setComplaints([...complaints, newComplaint]);
    alert(`${t.caseId} ${newCaseId}`);
    setFormData({
      phone: '',
      role: 'victim',
      location: '',
      incidentType: '',
      incidentDate: '',
      incidentTime: '',
      description: '',
      incidentLocation: '',
      videoFile: null
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setCurrentPage('home');
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Header
        t={t}
        isLoggedIn={isLoggedIn}
        language={language}
        setLanguage={setLanguage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        handleLogout={handleLogout}
      />


      {currentPage === "home" && (
        <HomePage
          t={t}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'login' && (
        <LoginPage
          setIsLoggedIn={setIsLoggedIn}
          setUserRole={setUserRole}
          setCurrentPage={setCurrentPage}
          t={t}
        />
      )}

      {currentPage === "complaint" && isLoggedIn && (
        <ComplaintPage
          t={t}
          formData={formData}
          setFormData={setFormData}
          handleComplaintSubmit={handleComplaintSubmit}
          caseId={caseId}
        />
      )}

      {currentPage === "track" && (
        <TrackPage
          t={t}
          complaints={complaints}
        />
      )}

      {currentPage === "dashboard" && isLoggedIn && (
        <DashboardPage
          t={t}
          userRole={userRole}
          complaints={complaints}
          setComplaints={setComplaints}
        />
      )}


      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-bold mb-2"> {t.appName} - {t.tagline}</p>
          <p className="text-gray-400 text-sm">© 2026 {t.appName}. All rights reserved. | Built with care for safety and justice.</p>
        </div>
      </footer>
    </div>
  );
};

export default PRASHANSA;
