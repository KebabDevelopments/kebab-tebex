'use client';

import { useEffect, useState } from 'react';
import type { ServerStatus } from '@/types';

export function useServerStatus() {
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/fivem/status', {
          cache: 'no-store',
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch server status');
        }
        
        const data = await response.json();
        setStatus(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching server status:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        // Set offline status on error
        setStatus({
          online: false,
          players: 0,
          maxPlayers: 48,
          hostname: 'KEBAB ROLEPLAY',
          map: 'Unknown',
          gamemode: 'Unknown',
        });
      } finally {
        setIsLoading(false);
      }
    };

    // Initial fetch
    fetchStatus();

    // Poll every 30 seconds
    const interval = setInterval(fetchStatus, 30000);

    return () => clearInterval(interval);
  }, []);

  return { status, isLoading, error };
}
