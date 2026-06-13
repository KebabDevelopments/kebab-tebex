'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Crown, Car, Briefcase, Zap, Shirt } from 'lucide-react';
import { getFeaturedProducts, getRarityColor } from '@/lib/store-data';
import { formatCurrency, cn } from '@/lib/utils';

const categoryIcons: Record<string, React.ElementType> = {
  vip: Crown,
  vehicles: Car,
  jobs: Briefcase,
  boosts: Zap,
  cosmetics: Shirt,
};

export function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product, index) => {
        const Icon = categoryIcons[product.category] || Crown;
        const rarityGradient = getRarityColor(product.rarity);
        
        return (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -8 }}
            className="group relative"
          >
            <div className={cn(
              'relative h-full p-6 rounded-2xl glass-strong overflow-hidden',
              'transition-all duration-300 hover:shadow-xl',
              `hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]`
            )}>
              {/* Sale Badge */}
              {product.limitedTime && product.salePrice && (
                <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full text-xs font-bold animate-pulse">
                  SALE
                </div>
              )}

              {/* Rarity Indicator */}
              <div className={cn(
                'absolute top-0 left-0 right-0 h-1 bg-gradient-to-r',
                rarityGradient
              )} />

              {/* Content */}
              <div className="relative z-10">
                {/* Category Icon */}
                <div className={cn(
                  'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4',
                  rarityGradient
                )}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Product Info */}
                <h3 className="text-xl font-display font-bold mb-2 group-hover:text-glow-purple transition-all">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Features Preview */}
                <ul className="space-y-1 mb-4">
                  {product.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="text-xs text-gray-500 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-kebab-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  {product.salePrice ? (
                    <>
                      <span className="text-2xl font-display font-bold gradient-text">
                        {formatCurrency(product.salePrice)}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        {formatCurrency(product.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-display font-bold gradient-text">
                      {formatCurrency(product.price)}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  href={`/store/${product.category}/${product.id}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-kebab-primary to-kebab-secondary font-medium hover:opacity-90 transition-all"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Hover Glow Effect */}
              <div className={cn(
                'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300',
                rarityGradient
              )} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
