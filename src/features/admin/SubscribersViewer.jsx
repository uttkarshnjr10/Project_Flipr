import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';
import { Mail } from 'lucide-react';

const SubscribersViewer = () => {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    httpClient.get(ENDPOINTS.ADMIN_SUBSCRIBERS)
      .then(res => setSubscribers(res.data.data || res.data || []))
      .catch(err => console.error("Error fetching subscribers"));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 max-w-4xl">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Newsletter Subscribers</h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
            Total: {subscribers.length}
        </span>
      </div>
      <ul className="divide-y divide-gray-100">
        {subscribers.length === 0 ? (
            <li className="p-6 text-center text-gray-500">No subscribers yet.</li>
        ) : (
            subscribers.map((sub, index) => (
                <li key={index} className="p-4 flex items-center gap-3 hover:bg-gray-50">
                    <div className="bg-blue-50 p-2 rounded-full text-blue-600">
                        <Mail size={16} />
                    </div>
                    <span className="text-gray-700 font-medium">{sub.email || sub}</span>
                </li>
            ))
        )}
      </ul>
    </div>
  );
};

export default SubscribersViewer;