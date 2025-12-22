// src/hooks/usePublicData.js
import { useState, useEffect } from 'react';
import httpClient from '../api/httpClient';
import { ENDPOINTS } from '../api/endpoints';

export const usePublicData = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, clientsRes] = await Promise.all([
          httpClient.get(ENDPOINTS.PROJECTS),
          httpClient.get(ENDPOINTS.CLIENTS)
        ]);

        // Helper to safely extract array data
        const getArrayData = (res) => {
           const potentialData = res.data?.data || res.data;
           return Array.isArray(potentialData) ? potentialData : [];
        };

        setProjects(getArrayData(projectsRes));
        setClients(getArrayData(clientsRes));

      } catch (err) {
        console.error("API Error:", err);
        // Optional: Set empty arrays on error to trigger fallback UI
        setProjects([]);
        setClients([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { projects, clients, loading };
};