import { NextResponse } from 'next/server';
import { getServerStatus, getDashboardStats } from '@/lib/fivem';

export async function GET() {
  try {
    const stats = await getDashboardStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching FiveM status:', error);
    return NextResponse.json(
      {
        online: false,
        players: 0,
        maxPlayers: 48,
        hostname: 'KEBAB ROLEPLAY',
        map: 'Unknown',
        gamemode: 'Unknown',
      },
      { status: 200 } // Return 200 even on error to prevent client crashes
    );
  }
}
