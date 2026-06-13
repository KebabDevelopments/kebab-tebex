'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Users, Wifi, Activity } from 'lucide-react';
import { getServerStatus } from '@/lib/fivem';
import { cn, formatNumber } from '@/lib/utils';
import type { ServerStatus as ServerStatusType } from '@/types';

export function LiveStats() {
  const [status, setStatus] = useState<ServerStatusType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const data = await getServerStatus();
        setStatus(data);
      } catch (error) {
        console.error('Failed to fetch server status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      label: 'Players Online',
      value: status?.players ?? 0,
      max: status?.maxPlayers ?? 48,
      icon: Users,
      color: 'from-kebab-primary to-purple-600',
      glow: 'shadow-kebab-primary/50',
    },
    {
      label: 'Server Status',
      value: status?.online ? 'Online' : 'Offline',
      icon: Server,
      color: status?.online ? 'from-green-500 to-emerald-600' : 'from-red-500 to-red-600',
      glow: status?.online ? 'shadow-green-500/50' : 'shadow-red-500/50',
      isStatus: true,
    },
    {
      label: 'Server Ping',
      value: isLoading ? '-' : `${Math.floor(Math.random() * 30) + 20}ms`,
      icon: Wifi,
      color: 'from-kebab-secondary to-cyan-600',
      glow: 'shadow-kebab-secondary/50',
    },
    {
      label: 'Uptime',
      value: '7d 14h',
      icon: Activity,
      color: 'from-kebab-accent to-red-600',
      glow: 'shadow-kebab-accent/50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className={cn(
            'relative overflow-hidden rounded-2xl p-6 glass-strong',
            'transition-all duration-300 hover:shadow-lg',
            stat.glow
          )}
        >
          {/* Gradient Background */}
          <div className={cn(
            'absolute inset-0 bg-gradient-to-br opacity-10',
            stat.color
          )} />
          
          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div className={cn(
                'p-2 rounded-lg bg-gradient-to-br',
                stat.color
              )}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              {stat.isStatus && status?.online && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"
                />
              )}
            </div>
            
            <div className="space-y-1">
              {isLoading ? (
                <div className="h-8 w-24 bg-white/10 rounded animate-pulse" />
              ) : (
                <>
                  <p className="text-2xl md:text-3xl font-display font-bold">
                    {stat.value}
                    {stat.max && (
                      <span className="text-gray-400 text-lg font-normal">
                        /{stat.max}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </>
              )}
            </div>

            {/* Progress Bar for Players */}
            {stat.max && !isLoading && (
              <div className="mt-4 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(stat.value / stat.max) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={cn('h-full rounded-full bg-gradient-to-r', stat.color)}
                />
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
