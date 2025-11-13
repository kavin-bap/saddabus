import React, { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

const Tracking = () => {
  const mapRef = useRef(null);

  useEffect(() => {
    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
      version: 'weekly',
    });

    loader.load().then(() => {
      const map = new google.maps.Map(mapRef.current, {
        center: { lat: 40.7128, lng: -74.0060 },
        zoom: 10,
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-background p-4">
      <div ref={mapRef} style={{ height: '400px' }} className="mb-4"></div>
      <ul className="space-y-2">
        <li>ETA 1</li>
        <li>ETA 2</li>
        <li>ETA 3</li>
      </ul>
    </div>
  );
};

export default Tracking;
