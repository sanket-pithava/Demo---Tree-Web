import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Bell, Search, Plus, ChevronDown, Edit2, Trash2,
    ChevronLeft, ChevronRight
} from 'lucide-react';

const Members = () => {
    const navigate = useNavigate();
    const members = [
        { name: 'Ethan Harper', role: 'Admin', branch: 'Main', status: 'Claimed', active: '2 days ago' },
        { name: 'Olivia Bennett', role: 'Manager', branch: 'North', status: 'Unclaimed', active: '1 week ago' },
        { name: 'Liam Carter', role: 'User', branch: 'South', status: 'Claimed', active: '3 days ago' },
        { name: 'Ava Davis', role: 'Admin', branch: 'East', status: 'Unclaimed', active: '2 weeks ago' },
        { name: 'Noah Evans', role: 'Manager', branch: 'West', status: 'Claimed', active: '1 day ago' },
        { name: 'Isabella Foster', role: 'User', branch: 'Main', status: 'Unclaimed', active: '4 days ago' },
        { name: 'Lucas Green', role: 'Admin', branch: 'North', status: 'Claimed', active: '5 days ago' },
        { name: 'Mia Hayes', role: 'Manager', branch: 'South', status: 'Unclaimed', active: '6 days ago' },
        { name: 'Jackson Ingram', role: 'User', branch: 'East', status: 'Claimed', active: '7 days ago' },
        { name: 'Sophia Jenkins', role: 'Admin', branch: 'West', status: 'Unclaimed', active: '8 days ago' },
    ];

    const filters = [
        { title: 'Role' },
        { title: 'Branch' },
        { title: 'Claimed / Unclaimed' },
        { title: 'Active / Inactive' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Members List</h1>
                <div className="flex items-center space-x-4">
                    <button className="h-12 w-12 bg-[#111827] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-md">
                        <Bell className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://i.pravatar.cc/100?u=admin" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Action Bar (Search & Add Member) */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-[500px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-100 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-sm font-medium"
                    />
                </div>
                <button
                    onClick={() => navigate('/users/add')}
                    className="flex items-center space-x-2 px-8 py-3.5 bg-primary-orange text-white font-bold text-[15px] rounded-2xl hover:bg-primary-orange-hover transition-all shadow-lg shadow-primary-orange/20"
                >
                    <span>Add Family Member</span>
                </button>
            </div>

            {/* Filter Bar */}
            <div className="flex items-center flex-wrap gap-3">
                {filters.map((filter, i) => (
                    <button key={i} className="flex items-center space-x-2 px-4 py-2 bg-[#FFF3EF] text-primary-orange rounded-xl text-[14px] font-bold hover:bg-[#FFEAE5] transition-all">
                        <span>{filter.title}</span>
                        <ChevronDown className="h-4 w-4" />
                    </button>
                ))}
            </div>

            {/* Members Table */}
            <div className="bg-white rounded-3xl border border-[#E8EAED] shadow-[0_4px_20px_rgba(0,0,0,0.02)] overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-[#E8EAED] bg-[#F9FAFB]/50">
                            <th className="px-8 py-5 text-[14px] font-bold text-[#111827]">Name</th>
                            <th className="px-8 py-5 text-[14px] font-bold text-[#111827]">Role</th>
                            <th className="px-8 py-5 text-[14px] font-bold text-[#111827]">Branch</th>
                            <th className="px-8 py-5 text-[14px] font-bold text-[#111827]">Claim Status</th>
                            <th className="px-8 py-5 text-[14px] font-bold text-[#111827]">Last Active</th>
                            <th className="px-8 py-5 text-[14px] font-bold text-[#111827]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8EAED]">
                        {members.map((member, i) => (
                            <tr key={i} className="hover:bg-gray-50/50 transition-all group">
                                <td className="px-8 py-5">
                                    <span className="text-[15px] font-bold text-[#111827]">{member.name}</span>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="text-[14px] font-medium text-[#6B7280]">{member.role}</span>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="text-[14px] font-medium text-[#6B7280]">{member.branch}</span>
                                </td>
                                <td className="px-8 py-5">
                                    <span className={`px-4 py-1.5 rounded-xl text-[13px] font-bold ${member.status === 'Claimed'
                                        ? 'bg-[#ECFDF5] text-[#10B981]'
                                        : 'bg-[#FEF2F2] text-[#EF4444]'
                                        }`}>
                                        {member.status}
                                    </span>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="text-[14px] font-medium text-[#6B7280]">{member.active}</span>
                                </td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 text-gray-400 hover:text-primary-orange hover:bg-[#FFF3EF] rounded-lg transition-all">
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination Footer */}
                <div className="px-8 py-6 border-t border-[#E8EAED] flex items-center justify-between">
                    <p className="text-[14px] font-bold text-primary-orange">
                        1 - 10 of 13 Pages
                    </p>
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-3">
                            <span className="text-[14px] font-bold text-[#111827]">The page on</span>
                            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer">
                                <span className="text-[14px] font-bold text-[#111827]">1</span>
                                <ChevronDown className="h-4 w-4 text-gray-500" />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 transition-all disabled:opacity-50">
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button className="p-2 border border-gray-200 rounded-lg bg-white shadow-sm text-gray-900 border-gray-300 hover:bg-gray-50 transition-all">
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Members;
