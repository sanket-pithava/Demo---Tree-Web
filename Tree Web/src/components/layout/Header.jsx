import React from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Header = ({ onMenuClick }) => {
    const { user, logout } = useAuth();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10">
            <div className="flex items-center flex-1">
                <button
                    onClick={onMenuClick}
                    className="p-2 mr-2 text-gray-600 lg:hidden cursor-pointer"
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
                <button className="p-2 text-gray-400 hover:text-gray-600 relative cursor-pointer">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center space-x-2 sm:space-x-3 border-l pl-2 sm:pl-4 border-gray-200 ml-2 sm:ml-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-gray-900">{user?.name || 'Admin User'}</p>
                        <p className="text-xs text-gray-500 capitalize">{user?.role || 'Administrator'}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                        <User className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
