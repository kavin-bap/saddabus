import React from 'react';

const Notifications = () => {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-heading">Arriving</h3>
          <p>Bus is arriving soon.</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-heading">Delay</h3>
          <p>Bus is delayed.</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-heading">Route</h3>
          <p>Route update.</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-heading">SOS</h3>
          <p>Emergency alert.</p>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
