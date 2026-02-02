import React from 'react';

const RememberForgotRow = ({ rememberMe, setRememberMe, onForgotClick }) => {
    return (
        <div className="flex items-center justify-between w-full text-sm">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    id="remember-me"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-primary-orange border-gray-300 rounded focus:ring-primary-orange cursor-pointer"
                />
                <label htmlFor="remember-me" className="text-gray-600 font-medium cursor-pointer">
                    Remember me?
                </label>
            </div>
            <button
                type="button"
                onClick={onForgotClick}
                className="text-primary-orange font-semibold hover:text-primary-orange-hover transition-colors cursor-pointer"
            >
                Forgot Password
            </button>
        </div>
    );
};

export default RememberForgotRow;
