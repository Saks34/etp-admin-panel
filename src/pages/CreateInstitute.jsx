import React, { useState } from 'react';
import { Building2, Mail, Lock, Save, MapPin, Phone, Sparkles } from 'lucide-react';

const CreateInstitute = () => {
    const [formData, setFormData] = useState({
        name: '',
        adminEmail: '',
        adminPassword: '',
        address: '',
        contactNumber: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // TODO: Call API to create institute
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Creating institute:', formData);
        alert('Institute creation logic to be implemented');
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen relative">
            {/* Animated Background */}
            <div className="fixed inset-0 bg-constellation opacity-30 -z-10"></div>

            <div className="max-w-4xl mx-auto animate-[fade-in-up_0.6s_ease-out]">
                {/* Header */}
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-4 bg-gradient-to-br from-admin-cyan to-admin-violet rounded-2xl shadow-divine-lg">
                            <Building2 className="w-10 h-10 text-white" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h1 className="display-divine text-holographic font-display">
                                Create Institution
                            </h1>
                            <p className="body-divine text-gray-400">
                                Add a new organization to the <span className="text-electric">ETP Ecosystem</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form Card */}
                <div className="glass-supreme rounded-3xl p-10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-nebula opacity-10"></div>

                    <div className="relative z-10">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Institution Name */}
                            <div className="group">
                                <label className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-admin-cyan" />
                                    Institution Name
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-6 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-cyan transition-all text-lg font-medium"
                                        placeholder="e.g. Cambridge International School"
                                        required
                                    />
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-admin-cyan to-admin-violet opacity-0 group-focus-within:opacity-10 transition-opacity pointer-events-none"></div>
                                </div>
                            </div>

                            {/* Admin Credentials Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Admin Email */}
                                <div className="group">
                                    <label className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-admin-violet" />
                                        Admin Email
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.adminEmail}
                                        onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                                        className="w-full px-6 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-violet transition-all font-medium"
                                        placeholder="admin@institution.com"
                                        required
                                    />
                                </div>

                                {/* Admin Password */}
                                <div className="group">
                                    <label className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase flex items-center gap-2">
                                        <Lock className="w-4 h-4 text-admin-magenta" />
                                        Admin Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            value={formData.adminPassword}
                                            onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                                            className="w-full px-6 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-magenta transition-all font-mono"
                                            placeholder="••••••••••••"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Contact Details Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Contact Number */}
                                <div className="group">
                                    <label className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-admin-emerald" />
                                        Contact Number
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.contactNumber}
                                        onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                                        className="w-full px-6 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-emerald transition-all font-medium"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>

                                {/* Address */}
                                <div className="group">
                                    <label className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-admin-amber" />
                                        Address
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        className="w-full px-6 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-amber transition-all font-medium"
                                        placeholder="New York, USA"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn-supreme w-full py-5 text-lg disabled:opacity-50 disabled:cursor-not-allowed relative group"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center justify-center gap-3">
                                            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Creating Institution...
                                        </span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-3">
                                            <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
                                            Create Institution
                                            <Save className="w-6 h-6 group-hover:-rotate-12 transition-transform" strokeWidth={2.5} />
                                        </span>
                                    )}
                                </button>
                            </div>

                            {/* Info Note */}
                            <div className="glass-subtle p-6 rounded-2xl border-l-4 border-admin-cyan">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-admin-cyan/20 rounded-xl">
                                        <Sparkles className="w-5 h-5 text-admin-cyan" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-sm mb-1">Pro Tip</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            The admin will receive a welcome email with login credentials. They can manage students, teachers, and all institutional settings from their dedicated portal.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-6 mt-8">
                    {[
                        { label: 'Total Institutes', value: '12', icon: Building2, color: 'from-admin-cyan to-admin-violet' },
                        { label: 'Active Users', value: '1.2K', icon: Sparkles, color: 'from-admin-violet to-admin-magenta' },
                        { label: 'Success Rate', value: '99%', icon: Save, color: 'from-admin-emerald to-admin-cyan' },
                    ].map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="stat-card group">
                                <div className={`inline-flex p-3 bg-gradient-to-br ${stat.color} rounded-xl mb-3 group-hover:scale-110 transition-transform`}>
                                    <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                                </div>
                                <p className="text-3xl font-black text-shimmer font-display">{stat.value}</p>
                                <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">{stat.label}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CreateInstitute;
