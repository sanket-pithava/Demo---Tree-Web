import React from 'react';
import {
    Users, ClipboardCheck, TreeDeciduous, Database, DollarSign,
    TrendingUp, TrendingDown, Plus, CheckCircle, MapPin, Calendar,
    ArrowUpRight, AlertCircle, Bell, Coins
} from 'lucide-react';

const StatsCard = ({ title, value, change, trend }) => (
    <div className="bg-white p-7 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED] flex flex-col justify-between h-full">
        <p className="text-[#8890A4] font-medium text-sm mb-2">{title}</p>
        <div>
            <h4 className="text-[32px] font-extrabold text-[#111827] leading-tight mb-1">{value}</h4>
            <p className={`text-[13px] font-extrabold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {change}
            </p>
        </div>
    </div>
);

const Dashboard = () => {
    const stats = [
        { title: 'Total Members', value: '1,234', change: '+10%', trend: 'up' },
        { title: 'Active Claims', value: '567', change: '-5%', trend: 'down' },
        { title: 'Trees Planted', value: '890', change: '+15%', trend: 'up' },
        { title: 'Storage Used', value: '75%', change: '+2%', trend: 'up' },
        { title: 'KCC Balance', value: '$1,500', change: '-3%', trend: 'down' },
    ];

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <h1 className="text-[34px] font-bold text-[#111827] tracking-tight">Dashboard</h1>
                <div className="flex items-center space-x-4">
                    <button className="h-12 w-12 bg-[#111827] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-md">
                        <Bell className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://i.pravatar.cc/100?u=admin" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {stats.map((stat, i) => <StatsCard key={i} {...stat} />)}
            </div>

            {/* Performance Overview Section */}
            <div>
                <h2 className="text-[22px] font-bold text-[#111827] mb-6">Performance Overview</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Member Growth Chart */}
                    <div className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED]">
                        <div className="flex flex-col mb-10">
                            <p className="text-[14px] font-medium text-[#8890A4]">Member Growth</p>
                            <h3 className="text-[34px] font-extrabold text-[#111827] mt-1 tracking-tight">+15%</h3>
                            <p className="text-[13px] text-green-500 font-bold mt-2">Last 30 Days <span className="text-[#10B981] ml-1">+5%</span></p>
                        </div>
                        <div className="h-44 w-full relative">
                            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                                <path
                                    d="M0,80 C40,20 60,80 100,60 C140,40 160,80 200,60 C240,40 260,80 300,50 C340,20 360,60 400,60"
                                    fill="none"
                                    stroke="#FF602E"
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="flex justify-between mt-10">
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((m) => (
                                    <span key={m} className="text-[11px] text-[#A0AEC0] font-bold tracking-widest uppercase">{m}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Claim Resolution Bar Chart */}
                    <div className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED]">
                        <div className="flex flex-col mb-10">
                            <p className="text-[14px] font-medium text-[#8890A4]">Claim Resolution Rate</p>
                            <h3 className="text-[34px] font-extrabold text-[#111827] mt-1 tracking-tight">95%</h3>
                            <p className="text-[13px] text-green-500 font-bold mt-2">Last Quarter <span className="text-[#10B981] ml-1">+2%</span></p>
                        </div>
                        <div className="h-44 w-full flex items-end justify-between px-2 gap-5">
                            {[0.6, 0.8, 0.7, 0.9, 0.85, 0.88].map((h, i) => (
                                <div key={i} className="flex flex-col items-center flex-1 h-full justify-end">
                                    <div className="w-full bg-[#FFEAE5] rounded-md" style={{ height: `${h * 120}px` }}></div>
                                    <span className="mt-8 text-[11px] text-[#A0AEC0] font-bold">Q{i < 3 ? i + 1 : 4}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions and Primary CTAs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Quick Actions */}
                <div className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED]">
                    <h3 className="text-[20px] font-bold text-[#111827] mb-8">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-5">
                        {['Add Person', 'Approve Requests', 'Create Branch', 'Create Event'].map((action) => (
                            <button key={action} className="py-4 border-2 border-[#FF602E] text-[#FF602E] font-bold text-[14px] rounded-xl hover:bg-[#FFF3EF] transition-all">
                                {action}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Primary CTAs */}
                <div className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED]">
                    <h3 className="text-[20px] font-bold text-[#111827] mb-8">Primary CTAs</h3>
                    <div className="grid grid-cols-2 gap-5">
                        <button className="py-4 border-2 border-[#FF602E] text-[#FF602E] font-bold text-[14px] rounded-xl hover:bg-[#FFF3EF] transition-all">
                            View Pending Approvals
                        </button>
                        <button className="py-4 border-2 border-[#FF602E] text-[#FF602E] font-bold text-[14px] rounded-xl hover:bg-[#FFF3EF] transition-all">
                            Manage Tree
                        </button>
                        <button className="py-4 border-2 border-[#FF602E] text-[#FF602E] font-bold text-[14px] rounded-xl hover:bg-[#FFF3EF] transition-all">
                            Go to Billing
                        </button>
                    </div>
                </div>
            </div>

            {/* Activity Feed and Alerts Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-16">
                <div className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED]">
                    <h3 className="text-[20px] font-bold text-[#111827] mb-8">Activity Feed</h3>
                    <div className="space-y-8">
                        {[
                            { title: 'Claims Approved', sub: '5 claims approved', icon: CheckCircle },
                            { title: 'Tree Changes', sub: '3 tree changes', icon: TreeDeciduous },
                            { title: 'Coin Adjustments', sub: '10 coin adjustments', icon: Coins }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center space-x-5">
                                <div className="h-12 w-12 bg-[#FFEAE5] rounded-xl flex items-center justify-center text-[#FF602E]">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-[16px] font-bold text-[#111827] leading-tight">{item.title}</p>
                                    <p className="text-[14px] font-medium text-[#8890A4]">{item.sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E8EAED]">
                    <h3 className="text-[20px] font-bold text-[#111827] mb-8">Alerts Panel</h3>
                    <div className="space-y-8">
                        {[
                            { title: 'Pending moderation', sub: '5 items pending' },
                            { title: 'Subscription / billing warnings', sub: '2 warnings' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center space-x-5">
                                <div className="h-12 w-12 bg-[#FFEAE5] rounded-xl flex items-center justify-center text-[#FF602E]">
                                    <Bell className="h-6 w-6" />
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-[16px] font-bold text-[#111827] leading-tight">{item.title}</p>
                                    <p className="text-[14px] font-medium text-[#8890A4]">{item.sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
