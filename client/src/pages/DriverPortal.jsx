import React from 'react';

const DriverPortal = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-heading mb-4">Driver Portal</h2>
        <input type="text" placeholder="Driver ID" className="w-full p-2 mb-4 border border-gray-300 rounded" />
        <input type="password" placeholder="PIN" className="w-full p-2 mb-4 border border-gray-300 rounded" />
        <button className="w-full bg-primary text-white p-2 rounded btn mb-4">Login</button>
        <button className="w-full bg-secondary text-white p-2 rounded btn">Mark Attendance</button>
      </div>
    </div>
  );
};

export default DriverPortal;
