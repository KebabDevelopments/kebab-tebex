'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: '🎮',
    title: 'Immersive Roleplay',
    description: 'Experience realistic roleplay with custom scripts, jobs, and interactions that bring Los Santos to life.',
    color: 'from-kebab-primary to-purple-600',
  },
  {
    icon: '🚗',
    title: 'Custom Vehicles',
    description: 'Access hundreds of custom vehicles with realistic handling, customization options, and performance upgrades.',
    color: 'from-kebab-secondary to-cyan-600',
  },
  {
    icon: '💼',
    title: 'Dynamic Economy',
    description: 'Build your empire through legitimate businesses or criminal enterprises in our player-driven economy.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: '👥',
    title: 'Active Community',
    description: 'Join thousands of active players, make friends, and become part of our thriving roleplay community.',
    color: 'from-kebab-accent to-red-600',
  },
  {
    icon: '⚡',
    title: 'High Performance',
    description: 'Optimized servers with excellent FPS, low latency, and 24/7 uptime for the best gaming experience.',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    icon: '🛡️',
    title: 'Fair Play',
    description: 'Advanced anti-cheat system and dedicated moderation team ensure a fair environment for all players.',
    color: 'from-blue-500 to-indigo-600',
  },
];

export function FeaturesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(features.length / 3));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.ceil(features.length / 3)) % Math.ceil(features.length / 3));
  };

  return (
    <div className="relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
          <span className="gradient-text">Why Choose Us?</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Discover what makes KEBAB ROLEPLAY the ultimate FiveM experience
        </p>
      </motion.div>

      {/* Carousel */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: `-${currentIndex * (100 / Math.ceil(features.length / 3))}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ width: `${Math.ceil(features.length / 3) * 100}%` }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="flex-1 min-w-[calc(33.333%-16px)]"
            >
              <div className={cn(
                'relative h-full p-8 rounded-2xl glass-strong overflow-hidden',
                'transition-all duration-300 hover:shadow-xl'
              )}>
                {/* Gradient Background */}
                <div className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-10',
                  feature.color
                )} />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={cn(
                    'w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl mb-6',
                    feature.color
                  )}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 glass-strong rounded-full hover:bg-white/20 transition-all hidden lg:block"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 glass-strong rounded-full hover:bg-white/20 transition-all hidden lg:block"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: Math.ceil(features.length / 3) }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={cn(
              'w-2 h-2 rounded-full transition-all duration-300',
              index === currentIndex 
                ? 'bg-kebab-primary w-8' 
                : 'bg-white/20 hover:bg-white/40'
            )}
          />
        ))}
      </div>
    </div>
  );
}
