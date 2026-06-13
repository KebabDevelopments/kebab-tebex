import { ServerStatus, DashboardStats } from '@/types';

const FIVEM_SERVER_URL = process.env.FIVEM_SERVER_URL || 'https://connect.kebabroleplay.com:30120';

export async function getServerStatus(): Promise<ServerStatus | null> {
  try {
    const response = await fetch(`${FIVEM_SERVER_URL}/info.json`, {
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch server status');
    }

    const data = await response.json();
    
    return {
      online: true,
      players: data.clients || 0,
      maxPlayers: data.sv_maxclients || 48,
      hostname: data.hostname || 'KEBAB ROLEPLAY',
      map: data.mapname || 'Los Santos',
      gamemode: data.gamemode || 'roleplay',
    };
  } catch (error) {
    console.error('Error fetching FiveM server status:', error);
    return {
      online: false,
      players: 0,
      maxPlayers: 48,
      hostname: 'KEBAB ROLEPLAY',
      map: 'Unknown',
      gamemode: 'Unknown',
    };
  }
}

export async function getPlayerCount(): Promise<number> {
  try {
    const response = await fetch(`${FIVEM_SERVER_URL}/players.json`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return 0;
    }

    const players = await response.json();
    return Array.isArray(players) ? players.length : 0;
  } catch (error) {
    console.error('Error fetching player count:', error);
    return 0;
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [serverStatus, playerCount] = await Promise.all([
    getServerStatus(),
    getPlayerCount(),
  ]);

  // Simulated stats - in production, these would come from server resources
  return {
    totalPlayers: playerCount,
    policeCount: Math.floor(playerCount * 0.15),
    emsCount: Math.floor(playerCount * 0.08),
    criminalCount: Math.floor(playerCount * 0.60),
    serverUptime: 86400 * 7, // 7 days simulated
    averagePing: 45 + Math.floor(Math.random() * 30),
    activeVehicles: Math.floor(playerCount * 0.8),
    serverFPS: 60,
  };
}

export async function checkServerOnline(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(`${FIVEM_SERVER_URL}/info.json`, {
      signal: controller.signal,
      cache: 'no-store',
    });

    clearTimeout(timeoutId);
    return response.ok;
  } catch {
    return false;
  }
}
