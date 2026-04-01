import React from 'react';

const ConfirmationPage: React.FC = () => {
  return (
    <div className="p-8 max-w-lg mx-auto font-sans text-center">
      <h2 className="text-4xl font-bold text-green-600 mb-4">Payment Successful!</h2>
      <p className="text-gray-600 text-lg mb-8">Your flight is confirmed. Have a great trip.</p>

      <div className="border-4 border-dashed border-blue-600 rounded-xl p-8 bg-blue-50 text-left shadow-lg relative">
        {/* Little styling trick to make it look like a ticket */}
        <div className="absolute top-1/2 -left-4 w-8 h-8 bg-white rounded-full border-r-4 border-blue-600"></div>
        <div className="absolute top-1/2 -right-4 w-8 h-8 bg-white rounded-full border-l-4 border-blue-600"></div>

        <h3 className="text-2xl font-bold text-blue-900 mb-6 uppercase tracking-wider border-b-2 border-blue-200 pb-2">Boarding Pass</h3>
        
        <div className="grid grid-cols-2 gap-y-4 text-gray-800">
          <div>
            <p className="text-sm text-gray-500 uppercase">Status</p>
            <p className="font-bold text-green-600">CONFIRMED</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase">Ticket Number</p>
            <p className="font-bold">TKT-987654321</p>
          </div>
          <div className="col-span-2">
            <p className="text-sm text-gray-500 uppercase">Flight</p>
            <p className="font-bold text-xl">BA202 <span className="text-gray-400 mx-2">✈</span> JFK to LHR</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase">Gate</p>
            <p className="font-bold text-2xl">G4</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase">Seat</p>
            <p className="font-bold text-2xl">12A</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;