import React, { useState } from 'react';
import { Camera, Calendar, ChevronDown, Search, X, MapPin } from 'lucide-react';

const FormSection = ({ title, children }) => (
    <div className="bg-white border border-[#E8EAED] rounded-3xl p-8 space-y-8">
        <h3 className="text-[18px] font-extrabold text-[#111827]">{title}</h3>
        {children}
    </div>
);

const InputField = ({ label, placeholder, type = "text", icon: Icon }) => (
    <div className="space-y-2 flex-1">
        <label className="text-[13px] font-bold text-[#111827]">{label}</label>
        <div className="relative">
            <input
                type={type}
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange/5 transition-all outline-none"
            />
            {Icon && <Icon className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />}
        </div>
    </div>
);

const Toggle = ({ label, sublabel, isActive, onToggle }) => (
    <div className="flex items-center justify-between p-4 border border-[#E8EAED] rounded-xl bg-[#F9FAFB]/30">
        <div className="flex flex-col">
            <span className="text-[14px] font-bold text-[#111827]">{label}</span>
            <span className="text-[12px] text-gray-500 font-medium">{sublabel}</span>
        </div>
        <button
            onClick={onToggle}
            className={`w-12 h-6 rounded-full transition-all relative ${isActive ? 'bg-primary-orange' : 'bg-gray-200'}`}
        >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isActive ? 'left-7' : 'left-1'}`} />
        </button>
    </div>
);

const AddMember = () => {
    const [gender, setGender] = useState('Female');
    const [isAlive, setIsAlive] = useState(true);
    const [hideSensitive, setHideSensitive] = useState(true);

    return (
        <div className="max-w-[1000px] mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
            <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Add Member</h1>

            {/* Basic Information */}
            <FormSection title="Basic Information">
                <div className="flex flex-col items-center space-y-4 pt-4">
                    <div className="relative">
                        <div className="h-28 w-28 rounded-full bg-[#FFEAE5] overflow-hidden border-4 border-white shadow-sm flex items-center justify-center">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arthur" alt="Avatar" className="h-20 w-20" />
                        </div>
                        <button className="absolute bottom-1 right-1 h-8 w-8 bg-white border border-gray-100 rounded-full shadow-md flex items-center justify-center text-gray-500 hover:text-primary-orange transition-all">
                            <Camera className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label="First Name" placeholder="Add" />
                    <InputField label="Last Name" placeholder="Add" />
                </div>

                <div className="space-y-4">
                    <label className="text-[13px] font-bold text-[#111827]">Gender</label>
                    <div className="flex items-center space-x-3">
                        {['Female', 'Male', 'Other'].map((g) => (
                            <button
                                key={g}
                                onClick={() => setGender(g)}
                                className={`px-6 py-2 rounded-full text-[14px] font-bold transition-all border ${gender === g
                                        ? 'bg-primary-orange text-white border-primary-orange shadow-lg shadow-primary-orange/20'
                                        : 'bg-white text-[#111827] border-gray-100 hover:border-primary-orange/40'
                                    }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>

                <Toggle
                    label="Living Status"
                    sublabel="Is the Person Still Alive?"
                    isActive={isAlive}
                    onToggle={() => setIsAlive(!isAlive)}
                />

                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    <InputField label="Date Of Birth" placeholder="MM/DD/YYYY" icon={Calendar} />
                </div>
            </FormSection>

            {/* Relationship Setup */}
            <FormSection title="Relationship Setup">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[13px] font-bold text-[#111827]">Relationship Type</label>
                        <div className="relative">
                            <select className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none appearance-none cursor-pointer font-medium text-gray-500">
                                <option>Spouse</option>
                                <option>Father</option>
                                <option>Mother</option>
                                <option>Sibling</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Find Family Member"
                            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-sm outline-none"
                        />
                    </div>

                    {/* Selected Member Card */}
                    <div className="flex items-center justify-between p-4 bg-[#FFEAE5] rounded-2xl border border-primary-orange/10">
                        <div className="flex items-center space-x-4">
                            <img src="https://i.pravatar.cc/100?u=arthur" alt="Arthur" className="h-12 w-12 rounded-full border-2 border-white shadow-sm" />
                            <div className="flex flex-col">
                                <span className="text-[15px] font-bold text-[#111827]">Arthur Harrison</span>
                                <span className="text-[12px] text-gray-500 font-medium">Existing Family Member</span>
                            </div>
                        </div>
                        <button className="h-8 w-8 bg-primary-orange text-white rounded-full flex items-center justify-center shadow-lg shadow-primary-orange/20 hover:scale-110 transition-all">
                            <X className="h-4 w-4 stroke-[3]" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                        <InputField label="Spouse Name" placeholder="Add" />
                        <InputField label="Anniversary Date" placeholder="MM/DD/YYYY" icon={Calendar} />
                    </div>
                </div>
            </FormSection>

            {/* Additional Detail */}
            <FormSection title="Additional Detail">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[13px] font-bold text-[#111827]">Place Of Birth</label>
                        <div className="relative">
                            <select className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none appearance-none cursor-pointer font-medium text-gray-400">
                                <option>Add Location</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <InputField label="Occupation" placeholder="Add" />
                </div>

                <div className="space-y-2">
                    <label className="text-[13px] font-bold text-[#111827]">Bio/ Notes</label>
                    <textarea
                        placeholder="Add"
                        rows={5}
                        className="w-full px-4 py-4 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange/5 transition-all outline-none resize-none"
                    />
                </div>
            </FormSection>

            {/* Privacy & Visibility */}
            <div className="text-center pt-10">
                <h2 className="text-[20px] font-extrabold text-[#111827] mb-8">Privacy & Visibility</h2>
                <div className="space-y-6 text-left">
                    <div className="bg-white border border-[#E8EAED] rounded-3xl p-8 space-y-6">
                        <div className="space-y-2">
                            <label className="text-[13px] font-bold text-[#111827]">Profile Visibility</label>
                            <div className="relative">
                                <select className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none appearance-none cursor-pointer font-medium text-gray-400">
                                    <option>Family Only</option>
                                    <option>Public</option>
                                    <option>Private</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>
                        </div>

                        <Toggle
                            label="Hide Sensitive Detail"
                            sublabel="Mask DOB and Contact info"
                            isActive={hideSensitive}
                            onToggle={() => setHideSensitive(!hideSensitive)}
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-center pt-8">
                <button className="px-32 py-4 bg-primary-orange text-white font-extrabold text-[16px] rounded-full hover:bg-primary-orange-hover transition-all shadow-xl shadow-primary-orange/25 tracking-wide">
                    Save & Add
                </button>
            </div>
        </div>
    );
};

export default AddMember;
