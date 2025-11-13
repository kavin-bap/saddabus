import React from 'react';

const Login = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-heading mb-4">Login</h2>
        <input type="text" placeholder="Phone or Email" className="w-full p-2 mb-4 border border-gray-300 rounded" />
        <button className="w-full bg-primary text-white p-2 rounded btn">Login</button>
        <div className="mt-4">
          <button className="w-full bg-red-500 text-white p-2 rounded mb-2">Login with Google</button>
          <button className="w-full bg-blue-600 text-white p-2 rounded">Login with Facebook</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
