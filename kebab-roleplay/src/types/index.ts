export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  discordId?: string;
  discordUsername?: string;
  discordAvatar?: string;
  roles: string[];
  vipStatus?: 'none' | 'vip' | 'premium' | 'legendary';
  fiveMIdentifiers?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ServerStatus {
  online: boolean;
  players: number;
  maxPlayers: number;
  hostname: string;
  map: string;
  gamemode: string;
  ping?: number;
  uptime?: number;
  resources?: ResourceInfo[];
}

export interface ResourceInfo {
  name: string;
  state: 'started' | 'stopped' | 'starting' | 'stopping';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  imageUrl?: string;
  tebxLink: string;
  features: string[];
  limitedTime?: boolean;
  salePrice?: number;
  saleEndsAt?: Date;
  stock?: number;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  order: number;
}

export interface NewsPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  category: 'update' | 'event' | 'maintenance' | 'announcement';
  imageUrl?: string;
  publishedAt: Date;
  updatedAt: Date;
  views: number;
  featured: boolean;
}

export interface Rule {
  id: string;
  category: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  examples: string[];
  order: number;
}

export interface StaffMember {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'developer' | 'moderator' | 'helper';
  department: string;
  online: boolean;
  discordId: string;
  joinDate: Date;
}

export interface Purchase {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'refunded' | 'cancelled';
  tebexOrderId: string;
  purchasedAt: Date;
  deliveredAt?: Date;
}

export interface LiveEvent {
  id: string;
  type: 'join' | 'leave' | 'death' | 'arrest' | 'robbery' | 'mission';
  message: string;
  timestamp: Date;
  playersInvolved?: string[];
}

export interface DashboardStats {
  totalPlayers: number;
  policeCount: number;
  emsCount: number;
  criminalCount: number;
  serverUptime: number;
  averagePing: number;
  activeVehicles: number;
  serverFPS: number;
}
