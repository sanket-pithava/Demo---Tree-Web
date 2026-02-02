import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Menu } from 'lucide-react';

const DashboardLayout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-background overflow-x-hidden">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <div className="flex-1 flex flex-col lg:ml-[260px] w-full min-w-0">
                {/* Mobile Menu Toggle - Moved here since Header is removed */}
                <div className="lg:hidden p-4 bg-white border-b border-gray-200 flex items-center">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 text-gray-600 cursor-pointer"
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                    <span className="ml-4 font-bold text-primary-orange">Kincore</span>
                </div>
                <main className="p-4 sm:p-6 lg:p-10 max-w-full overflow-x-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
