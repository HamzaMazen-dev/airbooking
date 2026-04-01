import React from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Payment processed. Generating ticket...');
    navigate('/confirmation');
  }; 

  return (
    <div className="p-8 max-w-md mx-auto font-sans">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Secure Checkout</h2>
      <p className="text-gray-600 mb-8 text-lg">Total due: <span className="font-bold text-blue-600">$580.00</span></p>

      <form onSubmit={handlePayment} className="flex flex-col gap-5 bg-white p-6 border border-gray-200 rounded-lg shadow-sm">
        <input 
          type="text" placeholder="Name on Card" required 
          className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
        <input 
          type="text" placeholder="Card Number" required maxLength={16}
          className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
        <div className="flex gap-4">
          <input 
            type="text" placeholder="MM/YY" required 
            className="p-3 border border-gray-300 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
          <input 
            type="text" placeholder="CVC" required 
            className="p-3 border border-gray-300 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>

        <button 
          type="submit" 
          className="w-full mt-4 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-md shadow-md transition-colors"
        >
          Pay $580.00
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
