import React from 'react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background p-4">
      <h1 className="text-3xl font-heading mb-4">Good Morning, User!</h1>
      <input type="text" placeholder="Search" className="w-full p-2 mb-4 border border-gray-300 rounded" />
      <div className="bg-gray-200 h-64 mb-4 flex items-center justify-center">Map Preview</div>
      <button className="bg-primary text-white p-2 rounded btn mr-2">Find Route</button>
      <button className="bg-secondary text-white p-2 rounded btn">Live ETA</button>
    </div>
  );
};

export default Dashboard;
