import React, { useState, useEffect } from 'react';

const Dashboard = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);

        const timer = setInterval(() => setTime(new Date()), 1000);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            clearInterval(timer);
        };
    }, []);

    const stats = [
        {
            label: 'Total Institutes',
            value: '12',
            icon: '🏢',
            gradient: 'from-admin-cyan to-admin-violet',
            trend: '+3 this month',
            trendUp: true,
            percentage: 25
        },
        {
            label: 'Total Users',
            value: '1,234',
            icon: '👥',
            gradient: 'from-admin-violet to-admin-magenta',
            trend: '+127 this week',
            trendUp: true,
            percentage: 68
        },
        {
            label: 'Active Verticals',
            value: '4',
            icon: '🚀',
            gradient: 'from-admin-emerald to-admin-cyan',
            trend: 'All operational',
            trendUp: true,
            percentage: 100
        },
        {
            label: 'System Health',
            value: '99.8%',
            icon: '💚',
            gradient: 'from-admin-amber to-admin-rose',
            trend: 'Excellent',
            trendUp: true,
            percentage: 99.8
        },
    ];

    const recentActivities = [
        {
            action: 'New Institute Created',
            description: 'Cambridge International School registered',
            time: '5 min ago',
            icon: '🏫',
            color: 'cyan',
            user: 'John Admin'
        },
        {
            action: 'Bulk Users Added',
            description: '45 students imported via Excel',
            time: '12 min ago',
            icon: '📊',
            color: 'violet',
            user: 'Sarah Manager'
        },
        {
            action: 'Vertical Activated',
            description: 'StudyStream enabled for Premium tier',
            time: '1 hour ago',
            icon: '⚡',
            color: 'emerald',
            user: 'System Auto'
        },
        {
            action: 'Security Update',
            description: 'SSL certificates renewed successfully',
            time: '2 hours ago',
            icon: '🔒',
            color: 'amber',
            user: 'Security Bot'
        },
    ];

    const quickActions = [
        { label: 'Create Institute', icon: '➕', color: 'from-admin-cyan to-admin-violet', path: '/create-institute' },
        { label: 'Manage Verticals', icon: '📦', color: 'from-admin-violet to-admin-magenta', path: '/verticals' },
        { label: 'Global Search', icon: '🔍', color: 'from-admin-emerald to-admin-cyan', path: '/search' },
        { label: 'System Analytics', icon: '📈', color: 'from-admin-amber to-admin-rose', path: '/analytics' },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 bg-constellation -z-10"></div>
            <div className="fixed inset-0 bg-matrix -z-10"></div>

            {/* Divine Cursor Glow */}
            <div
                className="fixed w-[600px] h-[600px] rounded-full pointer-events-none -z-10 transition-all duration-500 ease-out blur-3xl opacity-30"
                style={{
                    left: mousePosition.x - 300,
                    top: mousePosition.y - 300,
                    background: 'radial-gradient(circle, var(--color-admin-cyan) 0%, var(--color-admin-violet) 50%, transparent 70%)'
                }}
            ></div>

            <div className="max-w-7xl mx-auto px-6 py-10 relative">
                {/* Header Section */}
                <div className="mb-12 animate-[fade-in-up_0.6s_ease-out]">
                    <div className="flex items-center justify-between flex-wrap gap-6">
                        <div>
                            <h1 className="display-divine text-holographic mb-3 font-display">
                                Super Admin Portal
                            </h1>
                            <p className="body-divine text-gray-300/90">
                                Command center for the entire <span className="text-electric font-bold">ETP Ecosystem</span>
                            </p>
                        </div>
                        <div className="glass-supreme px-8 py-5 rounded-2xl">
                            <div className="text-center">
                                <p className="text-shimmer text-4xl font-bold font-mono mb-1">
                                    {time.toLocaleTimeString('en-US', { hour12: false })}
                                </p>
                                <p className="text-gray-400 text-sm font-medium">
                                    {time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="stat-card magnetic-card group"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-4 bg-gradient-to-br ${stat.gradient} rounded-2xl shadow-divine-md text-5xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                                    {stat.icon}
                                </div>
                                {stat.trendUp && (
                                    <div className="flex items-center gap-1 text-admin-emerald text-xs font-bold px-3 py-1.5 bg-admin-emerald/10 rounded-full border border-admin-emerald/30">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                        </svg>
                                        LIVE
                                    </div>
                                )}
                            </div>

                            <div className="space-y-3">
                                <p className="text-6xl font-black text-shimmer font-display tracking-tighter">
                                    {stat.value}
                                </p>
                                <p className="text-gray-300/90 text-sm font-semibold tracking-wide uppercase">
                                    {stat.label}
                                </p>

                                {/* Progress Bar */}
                                <div className="relative w-full h-2 bg-void-800 rounded-full overflow-hidden">
                                    <div
                                        className={`absolute top-0 left-0 h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 ease-out`}
                                        style={{ width: `${stat.percentage}%` }}
                                    ></div>
                                    <div className={`absolute top-0 left-0 h-full bg-gradient-to-r ${stat.gradient} rounded-full animate-pulse opacity-50`}
                                        style={{ width: `${stat.percentage}%` }}
                                    ></div>
                                </div>

                                <p className="text-gray-400 text-xs font-medium">
                                    {stat.trend}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="mb-12">
                    <h2 className="heading-divine text-holographic mb-8 font-display">
                        ⚡ Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {quickActions.map((action, index) => (
                            <button
                                key={index}
                                className="card-luminous shine-effect group text-left"
                                style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
                            >
                                <div className={`inline-flex p-5 bg-gradient-to-br ${action.color} rounded-2xl mb-5 text-6xl shadow-divine-lg group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500`}>
                                    {action.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-electric transition-colors">
                                    {action.label}
                                </h3>
                                <div className="flex items-center text-admin-cyan font-semibold text-sm group-hover:translate-x-2 transition-transform">
                                    Launch
                                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="glass-supreme rounded-3xl p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-nebula opacity-20"></div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="heading-divine text-holographic font-display">
                                🌟 Real-time Activity Feed
                            </h2>
                            <button className="btn-divine px-6 py-3 text-sm">
                                View All
                            </button>
                        </div>

                        <div className="space-y-4">
                            {recentActivities.map((activity, index) => (
                                <div
                                    key={index}
                                    className="card-ethereal p-6 group cursor-pointer relative overflow-hidden"
                                >
                                    {/* Animated gradient line */}
                                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-${activity.color}-500 to-${activity.color}-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>

                                    <div className="flex items-start gap-6">
                                        <div className={`p-4 bg-gradient-to-br from-${activity.color}-500 to-${activity.color}-600 rounded-2xl text-4xl shadow-divine-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 shrink-0`}>
                                            {activity.icon}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-4 mb-2">
                                                <h3 className="text-lg font-bold text-white group-hover:text-electric transition-colors">
                                                    {activity.action}
                                                </h3>
                                                <span className="text-gray-400 text-xs font-medium whitespace-nowrap">
                                                    {activity.time}
                                                </span>
                                            </div>
                                            <p className="text-gray-300/80 text-sm mb-3">
                                                {activity.description}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-admin-cyan to-admin-violet flex items-center justify-center text-xs font-bold">
                                                    {activity.user.charAt(0)}
                                                </div>
                                                <span className="text-gray-400 text-xs font-medium">
                                                    by {activity.user}
                                                </span>
                                            </div>
                                        </div>

                                        <svg className="w-6 h-6 text-gray-400 group-hover:text-admin-cyan group-hover:translate-x-2 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Status Footer */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-divine rounded-2xl p-6 text-center">
                        <div className="inline-flex p-3 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl mb-4 glow-divine">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 font-display">All Systems</h3>
                        <p className="text-emerald-400 font-semibold">Operational</p>
                    </div>

                    <div className="glass-divine rounded-2xl p-6 text-center">
                        <div className="inline-flex p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-4 glow-divine">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 font-display">Server Load</h3>
                        <p className="text-cyan-400 font-semibold">23% (Low)</p>
                    </div>

                    <div className="glass-divine rounded-2xl p-6 text-center">
                        <div className="inline-flex p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl mb-4 glow-divine">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 font-display">Uptime</h3>
                        <p className="text-purple-400 font-semibold">99.98%</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
