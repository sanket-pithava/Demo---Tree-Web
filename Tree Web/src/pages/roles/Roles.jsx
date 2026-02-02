import React, { useState } from 'react';
import { Bell, Search, Check } from 'lucide-react';

const PermissionRow = ({ label, isChecked }) => (
    <div className="flex items-center justify-between px-6 py-4 bg-white border border-[#E8EAED] rounded-xl hover:shadow-sm transition-all group">
        <span className="text-[14px] font-bold text-[#111827]">{label}</span>
        <div className={`h-5 w-5 rounded flex items-center justify-center transition-all ${isChecked ? 'bg-primary-orange' : 'border-2 border-[#E8EAED] bg-white group-hover:border-primary-orange/40'}`}>
            {isChecked && <Check className="h-3.5 w-3.5 text-white stroke-[3.5]" />}
        </div>
    </div>
);

const Roles = () => {
    const [activeRole, setActiveRole] = useState('Branch Admin');

    const roles = ['Branch Admin', 'Moderator', 'Member', 'Content Creator'];

    const permissionSections = [
        {
            title: 'Family Tree',
            permissions: [
                { label: 'View Tree', checked: true },
                { label: 'Edit Tree', checked: false },
                { label: 'Delete Nodes', checked: false }
            ]
        },
        {
            title: 'Media',
            permissions: [
                { label: 'Upload Media', checked: false },
                { label: 'Moderate Media', checked: false }
            ]
        },
        {
            title: 'Community',
            permissions: [
                { label: 'Create Posts', checked: true },
                { label: 'Moderate Posts', checked: false },
                { label: 'Moderate Comments', checked: false }
            ]
        },
        {
            title: 'Events',
            permissions: [
                { label: 'View Events', checked: false },
                { label: 'Create Events', checked: false }
            ]
        },
        {
            title: 'Administration',
            permissions: [
                { label: 'Manage Members', checked: false },
                { label: 'KCC Adjustments', checked: false }
            ]
        },
        {
            title: 'Commerce',
            permissions: [
                { label: 'K-Mall Access', checked: false }
            ]
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Roles & Permissions</h1>
                <div className="flex items-center space-x-4">
                    <button className="h-12 w-12 bg-[#111827] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-md">
                        <Bell className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://i.pravatar.cc/100?u=admin" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Action Bar (Search & Save) */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-[500px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] focus:outline-none text-sm font-medium"
                    />
                </div>
                <button className="px-10 py-3 bg-primary-orange text-white font-bold text-[15px] rounded-xl hover:bg-primary-orange-hover transition-all shadow-lg shadow-primary-orange/20">
                    Save Roles
                </button>
            </div>

            {/* Role Tab Selector */}
            <div className="bg-white border border-[#E8EAED] rounded-xl overflow-hidden flex shadow-sm">
                {roles.map((role) => (
                    <button
                        key={role}
                        onClick={() => setActiveRole(role)}
                        className={`flex-1 py-3 text-[14px] font-bold transition-all ${activeRole === role
                                ? 'bg-primary-orange text-white'
                                : 'text-[#111827] hover:bg-gray-50'
                            }`}
                    >
                        {role}
                    </button>
                ))}
            </div>

            {/* Permissions Content */}
            <div className="bg-[#F9FAFB]/50 border border-[#E8EAED] rounded-3xl p-8 space-y-10">
                {permissionSections.map((section) => (
                    <div key={section.title} className="space-y-4">
                        <h3 className="text-[18px] font-extrabold text-[#111827] ml-1">{section.title}</h3>
                        <div className="space-y-3">
                            {section.permissions.map((perm) => (
                                <PermissionRow
                                    key={perm.label}
                                    label={perm.label}
                                    isChecked={perm.checked}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Roles;
