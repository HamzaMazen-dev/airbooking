import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchPage: React.FC = () => {
  // Set up state for our three search inputs
  const [origin, setOrigin] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [date, setDate] = useState<string>('');

  // React Router hook to move the user to the next page
  const navigate = useNavigate();

  // Handle the form submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the page from refreshing

    // For now, we log the data. Later, you'll send this to your backend's API Gateway!
    console.log(`Searching flights from ${origin} to ${destination} on ${date}`);

    // Move the user to the flights results page
    navigate('/flights');
  };

  return (
    <div className="p-8 max-w-md mx-auto font-sans">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Find Your Flight</h2>

      <form onSubmit={handleSearch} className="flex flex-col gap-5">
        {/* Origin Input */}
        <div className="flex flex-col gap-1">
          <label htmlFor="origin" className="text-sm font-semibold text-gray-700">
            Origin
          </label>
          <input
            type="text"
            id="origin"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="e.g., Lagos"
            required
          />
        </div>

        {/* Destination Input */}
        <div className="flex flex-col gap-1">
          <label htmlFor="destination" className="text-sm font-semibold text-gray-700">
            Destination
          </label>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="e.g., Abuja"
            required
          />
        </div>

        {/* Date Input */}
        <div className="flex flex-col gap-1">
          <label htmlFor="date" className="text-sm font-semibold text-gray-700">
            Departure Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Search Flights
        </button>
      </form>
    </div>
  );
};

export default SearchPage;