import { NewsPost, Rule, StaffMember } from '@/types';

export const newsPosts: NewsPost[] = [
  {
    id: '1',
    title: 'Major Update v2.0 - New City Expansion',
    slug: 'major-update-v2-new-city-expansion',
    excerpt: 'We\'re excited to announce the biggest update yet! Explore new areas, discover hidden locations, and experience enhanced gameplay mechanics.',
    content: `
# KEBAB ROLEPLAY v2.0 - City Expansion

## What's New?

### 🏙️ New Districts
- **Vinewood Hills**: Luxury residential area with mansions and exclusive properties
- **Industrial Zone**: New job opportunities in manufacturing and logistics
- **Airport District**: Full LAX experience with flights, cargo, and security jobs

### 🚗 Vehicle Updates
- 50+ new vehicles added
- Enhanced handling system
- Custom tuning options
- New vehicle classes

### 💼 Job System Overhaul
- Revamped police department
- Enhanced EMS system
- New criminal organizations
- Business ownership improvements

### 🎮 Quality of Life
- Improved UI/UX
- Better performance optimization
- Bug fixes and stability improvements

## Installation
No action required! The update is live on all servers.

## Feedback
Join our Discord to share your thoughts and report any issues.
    `,
    authorId: 'admin-1',
    authorName: 'KebabDev',
    authorAvatar: 'https://cdn.discordapp.com/embed/avatars/0.png',
    category: 'update',
    imageUrl: '/images/news/v2-update.jpg',
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    views: 15420,
    featured: true,
  },
  {
    id: '2',
    title: 'Weekend Event - Double XP & Rewards',
    slug: 'weekend-event-double-xp-rewards',
    excerpt: 'This weekend only! Earn double XP from all activities and get exclusive rewards for participating.',
    content: `
# 🎉 Weekend Double XP Event

## Event Details

**When:** Friday 6PM - Sunday 11PM PST
**What:** 2x XP from ALL activities

## Bonus Rewards

Complete special event missions to earn:
- Exclusive clothing items
- Limited edition vehicle liveries
- In-game currency bonuses
- Discord role rewards

## How to Participate

1. Log in during the event period
2. Complete any activity for double XP
3. Look for event NPCs marked with ⭐
4. Turn in event missions for bonus rewards

Good luck and have fun!
    `,
    authorId: 'admin-2',
    authorName: 'KebabEvents',
    authorAvatar: 'https://cdn.discordapp.com/embed/avatars/1.png',
    category: 'event',
    imageUrl: '/images/news/double-xp.jpg',
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    views: 8932,
    featured: false,
  },
  {
    id: '3',
    title: 'Scheduled Maintenance - Server Improvements',
    slug: 'scheduled-maintenance-server-improvements',
    excerpt: 'We\'ll be performing scheduled maintenance to improve server stability and performance.',
    content: `
# 🔧 Scheduled Maintenance Notice

## When
**Date:** Tomorrow, 3:00 AM - 7:00 AM PST
**Duration:** Approximately 4 hours

## What We're Doing

- Database optimization
- Server hardware upgrades
- Anti-cheat improvements
- Performance enhancements

## Impact

Servers will be offline during this period. We apologize for any inconvenience.

## After Maintenance

Expect:
- Better server FPS
- Reduced latency
- Improved stability
- New features unlocked

Thank you for your patience!
    `,
    authorId: 'admin-1',
    authorName: 'KebabDev',
    authorAvatar: 'https://cdn.discordapp.com/embed/avatars/0.png',
    category: 'maintenance',
    imageUrl: '/images/news/maintenance.jpg',
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    views: 12453,
    featured: false,
  },
];

export const rules: Rule[] = [
  // General Rules
  {
    id: 'general-1',
    category: 'General',
    title: 'Respect All Players',
    description: 'Treat all players with respect. Harassment, discrimination, or toxic behavior will not be tolerated.',
    severity: 'high',
    examples: ['No racism, sexism, or hate speech', 'No personal attacks or insults', 'No spamming or trolling'],
    order: 1,
  },
  {
    id: 'general-2',
    category: 'General',
    title: 'No Cheating or Exploiting',
    description: 'Using cheats, hacks, mods, or exploiting bugs is strictly prohibited and will result in a permanent ban.',
    severity: 'critical',
    examples: ['No external trainers or mods', 'No exploiting game bugs', 'No using third-party software'],
    order: 2,
  },
  {
    id: 'general-3',
    category: 'General',
    title: 'Follow Roleplay Standards',
    description: 'Maintain realistic roleplay at all times. Powergaming, metagaming, and fail RP are not allowed.',
    severity: 'medium',
    examples: ['No powergaming (forcing actions)', 'No metagaming (using OOC knowledge IC)', 'Value your life appropriately'],
    order: 3,
  },
  
  // Communication Rules
  {
    id: 'comm-1',
    category: 'Communication',
    title: 'Voice Chat Guidelines',
    description: 'Use voice chat responsibly. No soundboarding, music, or excessive noise.',
    severity: 'low',
    examples: ['No soundboards or music bots', 'Keep background noise minimal', 'Use push-to-talk when possible'],
    order: 4,
  },
  {
    id: 'comm-2',
    category: 'Communication',
    title: 'Text Chat Etiquette',
    description: 'Keep text chat appropriate and relevant. No advertising other servers.',
    severity: 'medium',
    examples: ['No server advertising', 'No excessive caps or spam', 'Keep discussions appropriate'],
    order: 5,
  },
  
  // Combat Rules
  {
    id: 'combat-1',
    category: 'Combat',
    title: 'RDM (Random Death Match)',
    description: 'Killing other players without valid roleplay reason is prohibited.',
    severity: 'high',
    examples: ['Must have valid IC reason for killing', 'No shooting without prior RP interaction', 'Witness kills must have justification'],
    order: 6,
  },
  {
    id: 'combat-2',
    category: 'Combat',
    title: 'VDM (Vehicle Death Match)',
    description: 'Using vehicles as weapons against other players is not allowed.',
    severity: 'high',
    examples: ['No running players over intentionally', 'Vehicle accidents must be genuine RP', 'No ramming without cause'],
    order: 7,
  },
  {
    id: 'combat-3',
    category: 'Combat',
    title: 'New Life Rule (NLR)',
    description: 'After respawning, you cannot remember events leading to your death.',
    severity: 'medium',
    examples: ['Cannot return to death scene immediately', 'Cannot remember who killed you', 'Must create new RP scenario'],
    order: 8,
  },
  
  // Economy Rules
  {
    id: 'economy-1',
    category: 'Economy',
    title: 'No Real Money Trading',
    description: 'Selling in-game items, money, or accounts for real money is strictly forbidden.',
    severity: 'critical',
    examples: ['No selling accounts', 'No RMT for in-game currency', 'No black market trading'],
    order: 9,
  },
  {
    id: 'economy-2',
    category: 'Economy',
    title: 'Money Farming',
    description: 'Exploitative money-making methods that break immersion are prohibited.',
    severity: 'medium',
    examples: ['No AFK money grinding', 'No exploit farming methods', 'Must engage in legitimate RP for income'],
    order: 10,
  },
];

export const staffMembers: StaffMember[] = [
  {
    id: 'staff-1',
    userId: 'user-1',
    username: 'KebabKing',
    avatar: 'https://cdn.discordapp.com/embed/avatars/0.png',
    role: 'owner',
    department: 'Management',
    online: true,
    discordId: '123456789012345678',
    joinDate: new Date('2023-01-15'),
  },
  {
    id: 'staff-2',
    userId: 'user-2',
    username: 'KebabDev',
    avatar: 'https://cdn.discordapp.com/embed/avatars/1.png',
    role: 'developer',
    department: 'Development',
    online: true,
    discordId: '234567890123456789',
    joinDate: new Date('2023-02-01'),
  },
  {
    id: 'staff-3',
    userId: 'user-3',
    username: 'KebabAdmin',
    avatar: 'https://cdn.discordapp.com/embed/avatars/2.png',
    role: 'admin',
    department: 'Administration',
    online: false,
    discordId: '345678901234567890',
    joinDate: new Date('2023-03-10'),
  },
  {
    id: 'staff-4',
    userId: 'user-4',
    username: 'KebabMod1',
    avatar: 'https://cdn.discordapp.com/embed/avatars/3.png',
    role: 'moderator',
    department: 'Moderation',
    online: true,
    discordId: '456789012345678901',
    joinDate: new Date('2023-04-20'),
  },
  {
    id: 'staff-5',
    userId: 'user-5',
    username: 'KebabHelper',
    avatar: 'https://cdn.discordapp.com/embed/avatars/4.png',
    role: 'helper',
    department: 'Support',
    online: false,
    discordId: '567890123456789012',
    joinDate: new Date('2023-06-01'),
  },
];

export function getNewsBySlug(slug: string): NewsPost | undefined {
  return newsPosts.find(p => p.slug === slug);
}

export function getFeaturedNews(): NewsPost[] {
  return newsPosts.filter(p => p.featured);
}

export function getRecentNews(limit: number = 5): NewsPost[] {
  return [...newsPosts].sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  ).slice(0, limit);
}

export function getRulesByCategory(category: string): Rule[] {
  return rules.filter(r => r.category === category).sort((a, b) => a.order - b.order);
}

export function getRuleCategories(): string[] {
  return [...new Set(rules.map(r => r.category))];
}

export function getStaffByRole(role: string): StaffMember[] {
  return staffMembers.filter(s => s.role === role);
}

export function getOnlineStaff(): StaffMember[] {
  return staffMembers.filter(s => s.online);
}
