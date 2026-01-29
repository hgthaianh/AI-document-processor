import React from 'react';

const MetadataForm = ({ metadata }) => {
    if (!metadata) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <p>No metadata extracted yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {Object.entries(metadata).map(([key, value]) => (
                <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 capitalize mb-1">
                        {key.replace(/_/g, ' ')}
                    </label>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                        {value ? value.toString() : 'N/A'}
                    </div>
                </div>
            ))}
        </div>
    );
};
export default MetadataForm;
