'use client';

import { motion } from 'framer-motion';
import { useServerStatus } from '@/hooks/useServerStatus';
import { HeroSection } from '@/components/layout/HeroSection';
import { FeaturesCarousel } from '@/components/layout/FeaturesCarousel';
import { LiveStats } from '@/components/dashboard/LiveStats';
import { FeaturedProducts } from '@/components/store/FeaturedProducts';
import { RecentNews } from '@/components/community/RecentNews';

export default function Home() {
  const { status, isLoading } = useServerStatus();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection />

      {/* Live Stats Bar */}
      <section className="relative z-10 -mt-20 pb-20">
        <div className="container mx-auto px-4">
          <LiveStats />
        </div>
      </section>

      {/* Features Carousel */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <FeaturesCarousel />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="gradient-text">Premium Store</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Enhance your roleplay experience with exclusive packages, vehicles, and more
            </p>
          </motion.div>
          <FeaturedProducts />
        </div>
      </section>

      {/* Recent News */}
      <section className="py-20 relative bg-kebab-darker/50">
        <div className="container mx-auto px-4">
          <RecentNews />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-kebab-primary/20 via-kebab-secondary/20 to-kebab-accent/20" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 text-glow-purple">
              READY TO PLAY?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of players in the ultimate FiveM roleplay experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={`fivem://connect/${process.env.NEXT_PUBLIC_SERVER_IP || 'connect.kebabroleplay.com:30120'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-kebab-primary to-kebab-secondary rounded-lg font-bold text-lg neon-purple hover:shadow-[0_0_60px_rgba(139,92,246,0.8)] transition-all duration-300"
              >
                🎮 Connect Now
              </motion.a>
              <motion.a
                href="https://discord.gg/kebabroleplay"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass-strong rounded-lg font-bold text-lg hover:bg-white/10 transition-all duration-300"
              >
                💬 Join Discord
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
