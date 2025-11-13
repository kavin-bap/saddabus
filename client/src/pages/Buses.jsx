import React from 'react';

const Buses = () => {
  return (
    <div className="min-h-screen bg-background p-4">
      <select className="w-full p-2 mb-4 border border-gray-300 rounded">
        <option>Select City</option>
      </select>
      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-heading">Bus 1</h3>
          <div className="bg-gray-200 h-4 rounded"><div className="bg-success h-full w-3/4 rounded"></div></div>
        </div>
        {/* More buses */}
      </div>
    </div>
  );
};

export default Buses;
