import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Meals from './pages/Meals';
import MealDetail from './pages/MealDetail';

export default function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Meals />} />
          <Route path="/meal/:id" element={<MealDetail />} />
        </Routes>
      </Suspense>
    </Router>
  );
}