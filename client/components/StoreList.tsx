'use cliient';
import { useQuery } from "@tanstack/react-query";

const fetchStore = async({})=>{
  const { data: stores, isLoading, isError, error } = useQuery({
    queryKey: ['stores'],
    queryFn: async () => {
      const token = localStorage.getItem('metu_token');
      if (!token) {
        throw new Error('No token found. Please log in.');
      }
      const response = await fetch('http://localhost:4000/api/store', {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401) {
        localStorage.removeItem('metu_token');
        throw new Error('Session expired. Please log in again.');
      }

      if (!response.ok) {
        throw new Error('Failed to fetch stores');
      }
      
      return response.json();
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export default function StoreList() {
    return <>
    
    </>
}