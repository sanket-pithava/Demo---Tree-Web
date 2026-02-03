import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Plus, Minus, Target } from 'lucide-react';

const AddMemberTree = () => {
    const navigate = useNavigate();

    const FamilyNode = ({ name, date, location, image }) => (
        <div className="flex flex-col items-center">
            <div className="p-4 bg-white rounded-2xl border border-[#FFDED6] shadow-[0_4px_20px_rgba(255,96,46,0.05)] w-[180px]">
                <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-orange/20 mb-2">
                        <img src={image} alt={name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-sm font-bold text-[#111827]">{name}</h3>
                    <p className="text-[10px] text-gray-400 font-medium">{date}</p>
                    <p className="text-[10px] text-gray-400 font-medium leading-tight">{location}</p>
                </div>
            </div>
        </div>
    );

    const ActionNode = ({ label, type }) => (
        <button
            onClick={() => navigate(type === 'parent' ? '/trees/add-parent' : '/trees/add-child')}
            className="flex flex-col items-center group transition-all"
        >
            <div className="w-12 h-12 bg-primary-orange flex items-center justify-center rounded-xl shadow-lg shadow-primary-orange/20 group-hover:scale-105 transition-transform">
                <Plus className="text-white h-6 w-6" />
            </div>
            <span className="mt-2 text-[10px] font-bold text-gray-400">{label}</span>
        </button>
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Add Member</h1>
                <div className="flex items-center space-x-4">
                    <button className="h-12 w-12 bg-[#111827] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-md">
                        <Bell className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://i.pravatar.cc/100?u=admin" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Tree Section */}
            <div className="relative bg-white rounded-[32px] border border-gray-100 p-8 min-h-[700px] overflow-auto shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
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

                {/* Tree Visualization (Matching Image 4) */}
                <div className="mt-20 flex flex-col items-center">
                    {/* Root */}
                    <div className="mb-12">
                        <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=1" />
                    </div>

                    {/* Level 2 */}
                    <div className="relative flex justify-center space-x-32 mb-16">
                        <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-[#FF602E]/30"></div>
                        <div className="absolute -top-12 left-[18%] right-[18%] h-[1px] bg-[#FF602E]/30"></div>

                        <div className="relative flex flex-col items-center">
                            <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-[#FF602E]/30"></div>
                            <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=2" />
                        </div>
                        <div className="relative flex flex-col items-center">
                            <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-[#FF602E]/30"></div>
                            <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=3" />
                        </div>
                    </div>

                    {/* Level 3 (With Action Nodes) */}
                    <div className="relative flex justify-center space-x-8">
                        {/* Connecting lines from parent 1 */}
                        <div className="absolute -top-16 left-[18%] w-[1px] h-16 bg-[#FF602E]/30"></div>
                        <div className="absolute -top-16 left-[4%] right-[70%] h-[1px] bg-[#FF602E]/30"></div>

                        {/* Sub-tree 1 */}
                        <div className="flex flex-col items-center relative">
                            <div className="absolute -top-16 left-1/2 w-[1px] h-16 bg-[#FF602E]/30"></div>
                            <ActionNode label="Add Parent" type="parent" />
                        </div>
                        <div className="flex flex-col items-center relative">
                            <div className="absolute -top-16 left-1/2 w-[1px] h-16 bg-[#FF602E]/30"></div>
                            <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=4" />
                        </div>
                        <div className="flex flex-col items-center relative">
                            <div className="absolute -top-16 left-1/2 w-[1px] h-16 bg-[#FF602E]/30"></div>
                            <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=5" />
                        </div>

                        {/* Sub-tree 2 */}
                        <div className="flex flex-col items-center relative pt-8">
                            {/* Connecting lines from parent 2 */}
                            <div className="absolute -top-8 left-[-150%] right-[50%] h-[1px] bg-[#FF602E]/30"></div>
                            <div className="absolute -top-8 left-[50%] right-[-150%] h-[1px] bg-[#FF602E]/30"></div>
                            <div className="absolute -top-16 left-[50%] w-[1px] h-8 bg-[#FF602E]/30"></div>

                            <div className="flex space-x-8">
                                <div className="flex flex-col items-center relative">
                                    <div className="absolute -top-8 left-1/2 w-[1px] h-8 bg-[#FF602E]/30"></div>
                                    <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=6" />
                                </div>
                                <div className="flex flex-col items-center relative">
                                    <div className="absolute -top-8 left-1/2 w-[1px] h-8 bg-[#FF602E]/30"></div>
                                    <FamilyNode name="Arthur Harrison" date="DD/MM/YYYY" location="Location" image="https://i.pravatar.cc/150?u=7" />
                                </div>
                                <div className="flex flex-col items-center relative">
                                    <div className="absolute -top-8 left-1/2 w-[1px] h-8 bg-[#FF602E]/30"></div>
                                    <ActionNode label="Add Child" type="child" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddMemberTree;
