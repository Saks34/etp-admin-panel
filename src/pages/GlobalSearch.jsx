import React from 'react';
import { Search } from 'lucide-react';

const GlobalSearch = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Global Search</h1>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="relative">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                        type="text"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Search by name, email, or ID..."
                    />
                </div>
                <div className="mt-6 text-center text-gray-500">
                    Enter a search term to find users across all institutes.
                </div>
            </div>
        </div>
    );
};

export default GlobalSearch;
