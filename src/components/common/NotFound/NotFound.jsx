import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
    >
      <div className="bg-white bg-opacity-75 p-10 rounded-lg text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
        <h2 className="text-2xl text-gray-600 mb-8">Page Not Found</h2>
        <button onClick={()=>navigate(-1)} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 transition">
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NotFound;
