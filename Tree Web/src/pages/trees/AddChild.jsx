import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Camera, Calendar, MapPin, GraduationCap, Building2 } from 'lucide-react';

const AddChild = () => {
    const navigate = useNavigate();
    const [gender, setGender] = useState('Male');
    const [isAlive, setIsAlive] = useState(true);

    return (
        <div className="space-y-8 animate-in slide-in-from-right duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Add Child</h1>
                <div className="flex items-center space-x-4">
                    <button className="h-12 w-12 bg-[#111827] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-md">
                        <Bell className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://i.pravatar.cc/100?u=admin" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Form Container */}
            <div className="bg-white rounded-[32px] border border-gray-100 p-8 md:p-12 shadow-[0_4px_20px_rgba(0,0,0,0.02)] space-y-10">
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-[#111827]">Basic Information</h2>

                    {/* Profile Upload */}
                    <div className="flex justify-center">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#F3F4F6] bg-[#F9FAFB]">
                                <img src="https://i.pravatar.cc/150?u=child" alt="Child" className="w-full h-full object-cover opacity-50" />
                            </div>
                            <button className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-all text-[#111827]">
                                <Camera className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* First Name */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">First Name</label>
                            <input
                                type="text"
                                placeholder="Add"
                                className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                            />
                        </div>
                        {/* Last Name */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">Last Name</label>
                            <input
                                type="text"
                                placeholder="Add"
                                className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                            />
                        </div>
                    </div>

                    {/* Gender Selection */}
                    <div className="space-y-3">
                        <label className="text-[15px] font-bold text-[#111827]">Gender</label>
                        <div className="flex items-center space-x-3">
                            {['Male', 'Female', 'Other'].map((option) => (
                                <button
                                    key={option}
                                    onClick={() => setGender(option)}
                                    className={`px-8 py-2.5 rounded-full text-[14px] font-bold border transition-all ${gender === option
                                            ? 'bg-primary-orange text-white border-primary-orange shadow-lg shadow-primary-orange/20'
                                            : 'bg-white text-gray-700 border-gray-200 hover:border-primary-orange/50'
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Living Status */}
                    <div className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100 flex items-center justify-between">
                        <div>
                            <h3 className="text-[16px] font-bold text-[#111827]">Living Status</h3>
                            <p className="text-[13px] text-gray-500 font-medium whitespace-nowrap">Is the Person Still Alive?</p>
                        </div>
                        <button
                            onClick={() => setIsAlive(!isAlive)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isAlive ? 'bg-primary-orange' : 'bg-gray-200'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isAlive ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Date Of Birth */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">Date Of Birth</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-orange" />
                                <input
                                    type="text"
                                    placeholder="MM/DD/YYYY"
                                    className="w-full pl-12 pr-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                        {/* Place Of Birth */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">Place Of Birth</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Add location"
                                    className="w-full pl-12 pr-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                        {/* Current Location */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">Current Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Add"
                                    className="w-full pl-12 pr-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                        {/* School & Collage */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">School & Collage</label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Add"
                                    className="w-full pl-12 pr-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                        {/* Qualification */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">Qualification</label>
                            <div className="relative">
                                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Add"
                                    className="w-full pl-12 pr-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                        {/* Study Location */}
                        <div className="space-y-2">
                            <label className="text-[15px] font-bold text-[#111827]">Study Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Add"
                                    className="w-full pl-12 pr-5 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all text-[15px] font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center pt-6">
                    <button
                        onClick={() => navigate('/trees')}
                        className="w-full max-w-[400px] py-4 bg-primary-orange text-white font-bold text-[17px] rounded-2xl hover:bg-primary-orange-hover transition-all shadow-xl shadow-primary-orange/20"
                    >
                        Save & Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddChild;
