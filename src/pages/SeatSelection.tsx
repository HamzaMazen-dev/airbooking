import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SeatSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  
  // Mock seats based on your 'Seat' UML class
  const seats = ['12A', '12B', '12C', '14A', '14B', '14C'];

  const handleContinue = () => {
    if (selectedSeat) {
      console.log(`Seat ${selectedSeat} secured.`);
      navigate('/checkout');
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto font-sans">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Select Your Seat</h2>
      <p className="text-gray-600 mb-8">Click a seat to select it.</p>
      
      {/* Seat Grid */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center bg-white p-8 border border-gray-200 rounded-lg shadow-sm">
        {seats.map(seat => (
          <button
            key={seat}
            onClick={() => setSelectedSeat(seat)}
            className={`w-20 h-20 rounded-t-xl rounded-b-md font-bold text-lg transition-colors flex items-center justify-center border-2 
              ${selectedSeat === seat 
                ? 'bg-green-600 text-white border-green-700 shadow-md' 
                : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
              }`}
          >
            {seat}
          </button>
        ))}
      </div>

      <button 
        onClick={handleContinue} 
        disabled={!selectedSeat}
        className={`w-full py-4 rounded-md font-bold text-lg transition-colors
          ${selectedSeat 
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
      >
        Continue to Payment
      </button>
    </div>
  );
};

export default SeatSelectionPage;