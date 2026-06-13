import type { Metadata } from 'next';
import { Inter, Orbitron } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/components/layout/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  title: 'KEBAB ROLEPLAY | Premium FiveM Experience',
  description: 'Join the ultimate FiveM roleplay experience. Immersive gameplay, active community, and endless possibilities in Los Santos.',
  keywords: ['FiveM', 'GTA V', 'Roleplay', 'KEBAB', 'Gaming', 'Multiplayer'],
  authors: [{ name: 'KEBAB Roleplay Team' }],
  openGraph: {
    title: 'KEBAB ROLEPLAY | Premium FiveM Experience',
    description: 'Join the ultimate FiveM roleplay experience',
    type: 'website',
    locale: 'en_US',
    siteName: 'KEBAB ROLEPLAY',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KEBAB ROLEPLAY',
    description: 'Premium FiveM Roleplay Experience',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="antialiased min-h-screen bg-kebab-dark">
        <Providers>
          <div className="relative min-h-screen">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-kebab-primary/20 rounded-full blur-[128px] animate-pulse-slow" />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-kebab-secondary/20 rounded-full blur-[128px] animate-pulse-slow delay-1000" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-kebab-accent/10 rounded-full blur-[128px] animate-pulse-slow delay-500" />
              <div className="absolute inset-0 cyber-grid-bg opacity-30" />
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <Navbar />
              <main>{children}</main>
              <Footer />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
