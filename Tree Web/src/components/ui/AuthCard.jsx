import React from 'react';

const AuthCard = ({ children }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md mx-4">
      {children}
    </div>
  );
};

export default AuthCard;
