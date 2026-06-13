'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { getRecentNews } from '@/lib/cms-data';
import { formatDate } from '@/lib/utils';

export function RecentNews() {
  const news = getRecentNews(3);

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-between items-center mb-12"
      >
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-2">
            <span className="gradient-text">Latest News</span>
          </h2>
          <p className="text-gray-400">Stay updated with server updates and events</p>
        </div>
        <Link
          href="/news"
          className="hidden md:flex items-center gap-2 px-6 py-3 glass rounded-xl font-medium hover:bg-white/10 transition-all"
        >
          View All
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {news.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="group relative"
          >
            <Link href={`/news/${post.slug}`}>
              <div className="relative h-full p-6 rounded-2xl glass-strong overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-kebab-primary/20">
                {/* Category Badge */}
                <div className={cn(
                  'inline-block px-3 py-1 rounded-full text-xs font-bold mb-4',
                  post.category === 'update' && 'bg-blue-500/20 text-blue-400',
                  post.category === 'event' && 'bg-green-500/20 text-green-400',
                  post.category === 'maintenance' && 'bg-orange-500/20 text-orange-400',
                  post.category === 'announcement' && 'bg-purple-500/20 text-purple-400'
                )}>
                  {post.category.toUpperCase()}
                </div>

                {/* Title */}
                <h3 className="text-xl font-display font-bold mb-3 group-hover:text-glow-purple transition-all line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{post.authorName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                </div>

                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-kebab-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* Mobile View All Button */}
      <div className="md:hidden mt-8 text-center">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl font-medium hover:bg-white/10 transition-all"
        >
          View All News
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

// Helper for category badge colors
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
