import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DataAnalytics from './components/DataAnalytics';
import ThankYou from './components/ThankYou';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dataanalytics-course-in-coimbatore" element={<DataAnalytics />} />
        <Route path="/dataanalytics-course-in-coimbatore/thankyou" element={<ThankYou />} />
        <Route path="/dataanalytics-course-in-coimbatore/thankyou/" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/dataanalytics-course-in-coimbatore" />} />
      </Routes>
    </Router>
  );
}

export default App;
