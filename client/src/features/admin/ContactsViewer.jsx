import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';

const ContactsViewer = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    httpClient.get(ENDPOINTS.ADMIN_CONTACTS)
      .then(res => setContacts(res.data.data || res.data || []))
      .catch(err => console.error("Error fetching contacts"));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Contact Form Submissions</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-800 uppercase font-bold text-xs">
            <tr>
              <th className="px-6 py-3">Full Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Mobile</th>
              <th className="px-6 py-3">City</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {contacts.length === 0 ? (
                <tr><td colSpan="4" className="px-6 py-4 text-center">No messages found.</td></tr>
            ) : (
                contacts.map((contact, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{contact.fullName}</td>
                        <td className="px-6 py-4">{contact.email}</td>
                        <td className="px-6 py-4">{contact.mobileNumber}</td>
                        <td className="px-6 py-4">{contact.city}</td>
                    </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactsViewer;