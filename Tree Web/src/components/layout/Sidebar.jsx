import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard, Users, ShieldCheck, TreeDeciduous, GitBranch,
    FileText, Map, Calendar, ShoppingBag, Coins, BarChart3, X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
    const menuItems = [
        { title: 'Dashboard', path: '/', icon: LayoutDashboard },
        { title: 'Members', path: '/users', icon: Users },
        { title: 'Roles & Permissions', path: '/roles', icon: ShieldCheck },
        { title: 'Trees', path: '/trees', icon: TreeDeciduous },
        { title: 'Branch', path: '/branch', icon: GitBranch },
        { title: 'Content Control', path: '/content', icon: FileText },
        { title: 'Migration Map', path: '/map', icon: Map },
        { title: 'Event', path: '/events', icon: Calendar },
        { title: 'K-Mall', path: '/mall', icon: ShoppingBag },
        { title: 'KCC Coin', path: '/kcc', icon: Coins },
        { title: 'Report', path: '/reports', icon: BarChart3 },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>

            <div className={`
                w-[260px] min-h-screen bg-white border-r border-[#E8EAED] flex flex-col fixed left-0 top-0 z-40 transition-transform duration-300
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <div className="px-10 pt-12 pb-10 flex items-center justify-between">
                    <h1 className="text-[34px] font-extrabold text-[#FF602E] tracking-tighter leading-none">Kincore</h1>
                    <button onClick={onClose} className="lg:hidden p-2 text-gray-500 cursor-pointer">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="flex-1 px-5 space-y-1 overflow-y-auto pb-10">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                                if (window.innerWidth < 1024) onClose();
                            }}
                            className={({ isActive }) => `
                                flex items-center space-x-4 px-5 py-3 rounded-2xl text-[15px] transition-all cursor-pointer
                                ${isActive
                                    ? 'bg-[#FFEAE5] text-[#FF602E] font-bold'
                                    : 'text-[#111827] font-medium hover:bg-gray-50'}
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={`h-6 w-6 ${isActive ? 'text-[#FF602E]' : 'text-[#111827]'}`} />
                                    <span className={isActive ? 'text-[#FF602E]' : 'text-[#111827]'}>{item.title}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </>
    );
};

export default Sidebar;
