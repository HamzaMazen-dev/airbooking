import React from 'react';
import { useNavigate } from 'react-router-dom';

// 1. The Blueprint: We get this directly from your Class Diagram's "Flight" box
interface Flight {
  flightID: number;
  flightNumber: string;
  origin: string;
  destination: string;
  departure: string;
  arrival: string;
  status: string;
}

// 2. The Mock Data: Fake flights from the API Gateway
const mockFlights: Flight[] = [
  {
    flightID: 101,
    flightNumber: 'BA202',
    origin: 'JFK',
    destination: 'LHR',
    departure: '2026-05-10T08:00:00',
    arrival: '2026-05-10T20:00:00',
    status: 'ON_TIME'
  },
  {
    flightID: 102,
    flightNumber: 'AA505',
    origin: 'JFK',
    destination: 'LHR',
    departure: '2026-05-10T14:30:00',
    arrival: '2026-05-11T02:30:00',
    status: 'ON_TIME'
  }
];

const FlightResultsPage: React.FC = () => {
  const navigate = useNavigate();

  // According to the Sequence Diagram, selecting a flight moves us to Booking Init
  const handleSelectFlight = (flightID: number) => {
    console.log(`User selected flight: ${flightID}`);
    // Next step in the flow is selecting a seat for this flight!
    navigate('/seats'); 
  };

  return (
    <div className="p-8 max-w-2xl mx-auto font-sans">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Available Flights</h2>
      <p className="text-gray-600 mb-8">Select a flight to continue your booking.</p>

      {/* 3. The UI: Mapping over the array of flights to create "Cards" */}
      <div className="flex flex-col gap-5">
        {mockFlights.map((flight) => (
          <div 
            key={flight.flightID} 
            className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="mb-4 sm:mb-0">
              <h3 className="text-2xl font-bold text-blue-900 mb-1">{flight.flightNumber}</h3>
              <p className="text-gray-700 mb-1">
                <span className="font-semibold">{flight.origin}</span> to <span className="font-semibold">{flight.destination}</span>
              </p>
              <p className="text-sm text-gray-500">
                Departs: {new Date(flight.departure).toLocaleString()}
              </p>
            </div>
            
            <button 
              onClick={() => handleSelectFlight(flight.flightID)}
              className="w-full sm:w-auto px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-md transition-colors"
            >
              Select Flight
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightResultsPage;