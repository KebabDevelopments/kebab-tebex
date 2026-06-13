# KEBAB ROLEPLAY - FiveM Server Platform

A production-grade, enterprise-level FiveM web platform combining a Tebex-level store, GTA/FiveM server hub, Discord-integrated community system, live server analytics dashboard, and admin CMS system.

## 🚀 Features

### Core Systems
- **Ultra-Modern UI/UX**: Cyber neon + glassmorphism design with smooth animations
- **Live Server Dashboard**: Real-time FiveM server status, player counts, and analytics
- **Premium Store**: Tebex-integrated storefront with rarity tiers and sale systems
- **Discord Integration**: OAuth2 login, role synchronization, and webhook handling
- **CMS System**: News, rules, staff management with rich content support
- **Account System**: User profiles, purchase history, and VIP status tracking

### Technical Stack
- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS, Framer Motion
- **Authentication**: NextAuth.js with Discord OAuth2
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL/MongoDB ready (schema included)
- **Deployment**: Vercel-optimized

## 📁 Project Structure

```
kebab-roleplay/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # API Routes
│   │   │   ├── auth/           # NextAuth endpoints
│   │   │   ├── tebex/          # Tebex webhook handler
│   │   │   └── fivem/          # FiveM server status
│   │   ├── dashboard/          # User dashboard
│   │   ├── store/              # Store pages
│   │   ├── news/               # News articles
│   │   ├── rules/              # Server rules
│   │   └── community/          # Community pages
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   ├── layout/             # Layout components (Navbar, Footer, etc.)
│   │   ├── store/              # Store-specific components
│   │   ├── dashboard/          # Dashboard components
│   │   └── community/          # Community components
│   ├── lib/                    # Utility functions & data
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript types
│   └── styles/                 # Global styles
├── public/                     # Static assets
└── scripts/                    # Deployment scripts
```

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Discord Developer Account (for OAuth)
- Tebex Account (for store)
- FiveM Server (optional, for live stats)

### Quick Start

1. **Clone the repository**
```bash
cd kebab-roleplay
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env.local` file:
```env
# Discord OAuth
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32

# Tebex
TEBEX_SECRET=your_tebex_webhook_secret

# FiveM Server
FIVEM_SERVER_URL=https://your-server-ip:30120
NEXT_PUBLIC_SERVER_IP=connect.yourserver.com:30120
```

4. **Run development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to `http://localhost:3000`

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DISCORD_CLIENT_ID` | Discord OAuth Client ID | Yes |
| `DISCORD_CLIENT_SECRET` | Discord OAuth Client Secret | Yes |
| `NEXTAUTH_URL` | Your site URL | Yes |
| `NEXTAUTH_SECRET` | NextAuth secret key | Yes |
| `TEBEX_SECRET` | Tebex webhook secret | No |
| `FIVEM_SERVER_URL` | FiveM server API URL | No |
| `NEXT_PUBLIC_SERVER_IP` | Public server IP for connect | No |

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js` to customize colors:
```js
colors: {
  kebab: {
    primary: '#8B5CF6',    // Purple neon
    secondary: '#06B6D4',  // Cyan neon
    accent: '#EF4444',     // Red neon
    dark: '#0A0A0F',       // Deep dark background
  }
}
```

### Store Products
Edit `src/lib/store-data.ts` to add/modify products.

### Server Rules
Edit `src/lib/cms-data.ts` to update rules.

## 📦 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Docker (Self-Hosted)

```bash
docker build -t kebab-roleplay .
docker run -p 3000:3000 --env-file .env kebab-roleplay
```

## 🔗 Tebex Integration

### Setup Webhook

1. Go to Tebex Dashboard → Settings → Webhooks
2. Add webhook URL: `https://yourdomain.com/api/tebex/webhook`
3. Set events: Payment Completed, Refunded, Cancelled
4. Copy secret to `TEBEX_SECRET` env variable

### Product Links

Each product in `store-data.ts` has a `tebxLink` property that redirects to your Tebex checkout.

## 🎮 FiveM Integration

### Server Status API

The platform fetches live data from your FiveM server:
- `/info.json` - Server info
- `/players.json` - Player list

### Configuration

Update `FIVEM_SERVER_URL` in environment variables to point to your server.

## 📊 Database Schema

The platform is designed to work with PostgreSQL or MongoDB. Key collections/tables:

- `users` - User accounts (Discord linked)
- `purchases` - Transaction history
- `posts` - News articles
- `rules` - Server rules
- `staff` - Staff members

## 🚀 Performance

- ✅ SSR/SSG hybrid rendering
- ✅ Image optimization
- ✅ Edge API routes
- ✅ Lazy loading
- ✅ Cached server status
- ✅ Optimized animations

## 📝 License

This project is proprietary software created for KEBAB ROLEPLAY.

## 👥 Support

For issues and questions:
- GitHub Issues
- Discord: https://discord.gg/kebabroleplay

---

Built with ❤️ by the KEBAB Roleplay Team
