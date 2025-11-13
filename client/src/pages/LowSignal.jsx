import React from 'react';

const LowSignal = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-heading mb-4">Low Signal</h2>
        <p className="mb-4">Minimal info here</p>
        <button className="bg-primary text-white p-2 rounded btn">Refresh</button>
      </div>
    </div>
  );
};

export default LowSignal;
