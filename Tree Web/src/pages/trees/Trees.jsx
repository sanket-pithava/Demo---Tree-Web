import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Plus, Minus, Target } from 'lucide-react';

const Trees = () => {
    const navigate = useNavigate();

    const changeRequests = [
        { name: 'Priya Shah', type: 'Relation', message: 'Adding spouse relation to Rahul Shah', status: 'Approved' },
        { name: 'Priya Shah', type: 'Claim', message: 'Adding spouse relation to Rahul Shah', status: 'Pending' },
        { name: 'Priya Shah', type: 'Relation', message: 'Adding spouse relation to Rahul Shah', status: 'Rejected' },
        { name: 'Priya Shah', type: 'Relation', message: 'Adding spouse relation to Rahul Shah', status: 'Pending' },
    ];

    const FamilyNode = ({ name, date, location, image, hasAddOptions }) => (
        <div className="flex flex-col items-center">
            <div className="relative group p-4 bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] w-[180px]">
                <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-orange/20 mb-2">
                        <img src={image} alt={name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-sm font-bold text-[#111827]">{name}</h3>
                    <p className="text-[10px] text-gray-400 font-medium">{date}</p>
                    <p className="text-[10px] text-gray-400 font-medium">{location}</p>
                </div>

                {/* Hover options - Add Parent / Add Child */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 hidden group-hover:flex items-center space-x-2 bg-white px-3 py-2 rounded-xl shadow-xl border border-gray-100 z-10 transition-all">
                    <button
                        onClick={() => navigate('/trees/add-parent')}
                        className="text-[10px] font-bold text-primary-orange hover:text-primary-orange-hover whitespace-nowrap"
                    >
                        Add Parent
                    </button>
                    <div className="w-[1px] h-3 bg-gray-200"></div>
                    <button
                        onClick={() => navigate('/trees/add-child')}
                        className="text-[10px] font-bold text-primary-orange hover:text-primary-orange-hover whitespace-nowrap"
                    >
                        Add Child
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Trees</h1>
                <div className="flex items-center space-x-4">
                    <button className="h-12 w-12 bg-[#111827] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-md">
                        <Bell className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm cursor-pointer">
                        <img src="https://i.pravatar.cc/100?u=admin" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-[440px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-sm font-medium"
                    />
                </div>
                <button
                    onClick={() => navigate('/trees/add')}
                    className="flex items-center space-x-2 px-10 py-3 bg-primary-orange text-white font-bold text-[15px] rounded-2xl hover:bg-primary-orange-hover transition-all shadow-lg shadow-primary-orange/20"
                >
                    <span>Add Member</span>
                </button>
            </div>

            {/* Tree Section */}
            <div className="relative bg-white rounded-[32px] border border-gray-100 p-8 min-h-[600px] overflow-auto shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                {/* Generation Badge */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-[#FFEAE5] text-[#FF602E] px-4 py-1 rounded-full text-[12px] font-bold">
                    4 Generation / 24 Member
                </div>

                {/* Zoom Controls */}
                <div className="absolute top-6 right-6 flex flex-col items-center bg-[#FFEAE5] rounded-xl overflow-hidden">
                    <button className="p-2 text-primary-orange hover:bg-[#FFDED6] border-b border-primary-orange/10"><Plus className="h-5 w-5" /></button>
                    <button className="p-2 text-primary-orange hover:bg-[#FFDED6] border-b border-primary-orange/10"><Minus className="h-5 w-5" /></button>
                    <button className="p-2 text-primary-orange hover:bg-[#FFDED6]"><Target className="h-5 w-5" /></button>
                </div>

                {/* Tree Visualization (Simplified for Mockup) */}
                <div className="mt-16 flex flex-col items-center space-y-12">
                    {/* Level 1 */}
                    <FamilyNode
                        name="Arthur Harrison"
                        date="DD/MM/YYYY"
                        location="Location"
                        image="https://i.pravatar.cc/150?u=1"
                    />

                    <div className="relative flex justify-center space-x-24">
                        {/* Connecting Lines (Mockup) */}
                        <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-primary-orange/20"></div>
                        <div className="absolute -top-12 left-[calc(25%+12px)] right-[calc(25%+12px)] h-[1px] bg-primary-orange/20"></div>

                        <FamilyNode
                            name="Arthur Harrison"
                            date="DD/MM/YYYY"
                            location="Location"
                            image="https://i.pravatar.cc/150?u=2"
                        />
                        <FamilyNode
                            name="Arthur Harrison"
                            date="DD/MM/YYYY"
                            location="Location"
                            image="https://i.pravatar.cc/150?u=3"
                        />
                    </div>
                </div>
            </div>

            {/* Change Requests Section */}
            <div className="space-y-4 pt-4">
                <h2 className="text-2xl font-bold text-[#111827]">Change Requests</h2>

                {/* Tabs */}
                <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-fit">
                    {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
                        <button
                            key={tab}
                            className={`px-8 py-2.5 rounded-xl text-[14px] font-bold transition-all ${tab === 'All' ? 'bg-primary-orange text-white shadow-lg shadow-primary-orange/20' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Requests List */}
                <div className="space-y-3">
                    {changeRequests.map((request, idx) => (
                        <div key={idx} className="bg-white p-5 md:px-8 border border-gray-100 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-all group">
                            <div className="flex flex-col">
                                <div className="flex items-center space-x-3 mb-1">
                                    <span className="text-[17px] font-bold text-[#111827]">{request.name}</span>
                                    <span className="px-3 py-0.5 rounded-lg text-[11px] font-bold bg-[#EBE9FE] text-[#6366F1]">
                                        {request.type}
                                    </span>
                                </div>
                                <span className="text-[14px] font-medium text-gray-500">{request.message}</span>
                            </div>

                            <div className="flex items-center space-x-3">
                                {request.status === 'Pending' ? (
                                    <>
                                        <button className="px-8 py-2.5 bg-[#FEF2F2] text-[#EF4444] rounded-xl text-[14px] font-bold hover:bg-[#FEE2E2] transition-colors">Reject</button>
                                        <button className="px-8 py-2.5 bg-[#ECFDF5] text-[#10B981] rounded-xl text-[14px] font-bold hover:bg-[#D1FAE5] transition-colors">Approve</button>
                                    </>
                                ) : (
                                    <span className={`px-10 py-2.5 rounded-xl text-[14px] font-bold ${request.status === 'Approved' ? 'bg-[#ECFDF5] text-[#10B981]' : 'bg-[#FEF2F2] text-[#EF4444]'
                                        }`}>
                                        {request.status}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Trees;
