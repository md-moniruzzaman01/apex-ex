import React from 'react';
import { features } from './constants';

const NewFeatureContainer = () => {
    return (
<div className="bg-white dark:bg-shadeOfGray dark:text-white rounded-2xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-lg font-semibold">What's New</h5>
        <button className="text-gray-500 hover:text-gray-700 text-xl">⋮</button>
      </div>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-100 dark:border-gray-700 rounded-xl p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
          >
            <h6 className="font-medium text-gray-800 dark:text-gray-100 mb-1">
              {feature.title}
            </h6>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {feature.description}
            </p>
            <p className="text-xs text-gray-400">{feature.date}</p>
          </div>
        ))}
      </div>
    </div>
    );
};

export default NewFeatureContainer;