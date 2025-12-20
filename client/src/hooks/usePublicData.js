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

        // Support standard response 
        const pData = projectsRes.data.data || projectsRes.data || [];
        const cData = clientsRes.data.data || clientsRes.data || [];

        setProjects(pData);
        setClients(cData);
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { projects, clients, loading };
};