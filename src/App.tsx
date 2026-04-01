import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import all your newly created Tailwind pages
import SearchPage from './pages/SearchPage';
import FlightResultsPage from './pages/FlightResultsPage';
import SeatSelection from './pages/SeatSelection';
import PaymentPage from './pages/PaymentPage';
import Boarding from './pages/boarding';

const App: React.FC = () => {
  return (
    <Router>
      {/* A simple global header using Tailwind so your app feels complete */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold tracking-wider hover:text-blue-200 transition-colors">
            ✈️ airbooking.com
          </Link>
        </div>
      </header>

      {/* Main content area */}
      <main className="min-h-screen bg-gray-50 py-8 ">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/flights" element={<FlightResultsPage />} />
          <Route path="/seats" element={<SeatSelection />} />
          <Route path="/checkout" element={<PaymentPage />} />
          <Route path="/confirmation" element={<Boarding />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;