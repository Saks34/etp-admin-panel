import React from 'react';

const VerticalManager = () => {
    const verticals = ['TeachFlow', 'ExamGuard', 'HybridOS', 'StudyStream'];
    const institutes = [
        { id: 1, name: 'Springfield High', access: ['TeachFlow', 'ExamGuard'] },
        { id: 2, name: 'Tech University', access: ['TeachFlow', 'HybridOS', 'StudyStream'] },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Vertical Manager</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Institute</th>
                            {verticals.map(v => (
                                <th key={v} className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{v}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {institutes.map((inst) => (
                            <tr key={inst.id}>
                                <td className="px-6 py-4 font-medium text-gray-900">{inst.name}</td>
                                {verticals.map(v => (
                                    <td key={v} className="px-6 py-4">
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" checked={inst.access.includes(v)} readOnly />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VerticalManager;
