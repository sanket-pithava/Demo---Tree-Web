import React from 'react';

const PrimaryButton = ({ children, onClick, type = "button", className = "", disabled }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
        w-full bg-primary-orange hover:bg-primary-orange-hover 
        text-white font-semibold py-3 px-6 rounded-full
        transition-colors duration-200 shadow-md
        focus:outline-none focus:ring-2 focus:ring-primary-orange focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        cursor-pointer
        ${className}
      `}
        >
            {children}
        </button>
    );
};

export default PrimaryButton;
