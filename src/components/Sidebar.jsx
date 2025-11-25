import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, Layers, Sparkles, TrendingUp, Shield, Zap } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();
    const [hoveredLink, setHoveredLink] = useState(null);

    const links = [
        {
            name: 'Dashboard',
            path: '/',
            icon: LayoutDashboard,
            color: 'from-admin-cyan to-admin-violet',
            description: 'Overview & Analytics'
        },
        {
            name: 'Create Institute',
            path: '/create-institute',
            icon: Building2,
            color: 'from-admin-violet to-admin-magenta',
            description: 'Add New Organization'
        },
        {
            name: 'Global Search',
            path: '/users',
            icon: Users,
            color: 'from-admin-emerald to-admin-cyan',
            description: 'Find Users & Data'
        },
        {
            name: 'Verticals',
            path: '/verticals',
            icon: Layers,
            color: 'from-admin-amber to-admin-rose',
            description: 'Manage Products'
        },
    ];

    const quickStats = [
        { label: 'Uptime', value: '99.8%', icon: TrendingUp, color: 'text-admin-emerald' },
        { label: 'Security', value: 'AAA+', icon: Shield, color: 'text-admin-cyan' },
    ];

    return (
        <div className="h-screen w-72 fixed left-0 top-0 flex flex-col glass-supreme border-r border-glass-border overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-nebula opacity-30 -z-10"></div>
            <div className="absolute inset-0 bg-matrix opacity-5 -z-10"></div>

            {/* Header */}
            <div className="p-8 border-b border-glass-border relative">
                <div className="absolute inset-0 bg-gradient-to-r from-admin-cyan/10 to-admin-violet/10"></div>
                <div className="relative">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-admin-cyan to-admin-violet rounded-2xl blur-lg opacity-50"></div>
                            <div className="relative p-3 bg-gradient-to-br from-admin-cyan to-admin-violet rounded-2xl shadow-divine-md">
                                <Sparkles className="w-7 h-7 text-white" strokeWidth={2.5} />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-holographic font-display tracking-tight">
                                Super Admin
                            </h1>
                            <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase">God Mode Active</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {links.map((link, index) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    const isHovered = hoveredLink === link.path;

                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            onMouseEnter={() => setHoveredLink(link.path)}
                            onMouseLeave={() => setHoveredLink(null)}
                            className={`relative block p-4 rounded-2xl transition-all duration-300 group ${isActive
                                    ? 'glass-elevated'
                                    : 'glass-subtle hover:glass-elevated'
                                }`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Active Indicator */}
                            {isActive && (
                                <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-20 rounded-2xl`}></div>
                            )}

                            {/* Hover Glow */}
                            {isHovered && !isActive && (
                                <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-10 rounded-2xl`}></div>
                            )}

                            {/* Content */}
                            <div className="relative flex items-center gap-4">
                                <div className={`p-3 bg-gradient-to-br ${link.color} rounded-xl shadow-divine-sm transition-all duration-300 ${isActive || isHovered ? 'scale-110 rotate-6' : ''
                                    }`}>
                                    <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                                </div>
                                <div className="flex-1">
                                    <p className={`font-bold text-sm transition-colors ${isActive ? 'text-electric' : 'text-white group-hover:text-electric'
                                        }`}>
                                        {link.name}
                                    </p>
                                    <p className="text-xs text-gray-400 font-medium">
                                        {link.description}
                                    </p>
                                </div>
                                {isActive && (
                                    <div className="w-2 h-2 rounded-full bg-gradient-to-br from-admin-cyan to-admin-violet shadow-glow-sm animate-pulse"></div>
                                )}
                            </div>

                            {/* Animated Border on Hover */}
                            {isHovered && (
                                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${link.color} rounded-full`}></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Quick Stats */}
            <div className="p-4 space-y-3 border-t border-glass-border">
                {quickStats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={index}
                            className="glass-subtle p-4 rounded-xl hover:glass-elevated transition-all duration-300 group cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <Icon className={`w-5 h-5 ${stat.color} group-hover:scale-110 transition-transform`} strokeWidth={2.5} />
                                <div className="flex-1">
                                    <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
                                    <p className="text-lg font-black text-white font-mono">{stat.value}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* User Profile */}
            <div className="p-6 border-t border-glass-border relative">
                <div className="absolute inset-0 bg-gradient-to-t from-admin-violet/10 to-transparent"></div>
                <div className="relative glass-divine p-4 rounded-2xl">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-admin-magenta to-admin-rose rounded-full blur-md opacity-50"></div>
                            <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-admin-magenta to-admin-rose flex items-center justify-center font-black text-white text-lg shadow-divine-md">
                                SA
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full border-2 border-void-950 shadow-glow-sm"></div>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-white mb-0.5">Super Admin</p>
                            <div className="flex items-center gap-2">
                                <Zap className="w-3 h-3 text-admin-amber" strokeWidth={3} />
                                <p className="text-xs text-admin-amber font-bold tracking-wide">GOD MODE</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
