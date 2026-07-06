import { ArrowRight, ArrowUpRight, Play, Plus, Star } from 'lucide-react';
import { ASSETS } from '../constants';
import { scrollToShop } from '../utils/scroll';

export default function MobileHero() {
  return (
    <div className="flex md:hidden flex-1 flex-col overflow-hidden px-4">
      {/* Top text */}
      <div className="text-center pt-2 pb-4 animate-text-reveal delay-200">
        <h1
          className="font-serif-display text-[#1a3d1a] leading-[0.95] tracking-tight"
          style={{ fontSize: '36px' }}
        >
          Everything Your Pets Love
        </h1>
        <p className="text-gray-600 text-sm mt-2">
          Premium food, toys and essentials picked with love.
        </p>
        <button
          onClick={scrollToShop}
          className="mt-4 inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-hover transition-colors text-white font-medium rounded-full px-5 py-2.5 text-sm"
        >
          Explore Products
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Two cards */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 animate-slide-up delay-400">
          <div className="relative rounded-2xl overflow-hidden aspect-square">
            <img src={ASSETS.productCard} alt="Cozy Cat House" className="w-full h-full object-cover" />
            <button
              aria-label="View product"
              onClick={scrollToShop}
              className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-brand-green flex items-center justify-center"
            >
              <ArrowUpRight size={14} className="text-white" />
            </button>
          </div>
          <div className="mt-2">
            <p className="text-gray-700 text-xs">Cozy Cat House</p>
            <p className="text-[#1a3d1a] font-bold text-sm">182 QR</p>
          </div>
        </div>

        <div className="flex-1 animate-slide-up delay-500">
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '3 / 4' }}>
            <img src={ASSETS.videoCard} alt="Product review video" className="w-full h-full object-cover" />
            <button
              aria-label="Play video"
              className="absolute left-1/2 -translate-x-1/2 bottom-4 w-9 h-9 rounded-full bg-brand-green flex items-center justify-center"
            >
              <Play size={14} className="text-white" fill="white" />
            </button>
          </div>
          <p className="mt-2 text-gray-700 text-center text-[11px]">
            Watch Product Reviews on TikTok and YouTube
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-4 mb-4 animate-fade-up delay-600">
        <div className="flex items-center gap-2">
          <div className="flex items-center -space-x-2">
            <img src={ASSETS.avatar} alt="" className="w-7 h-7 rounded-full border-2 border-background object-cover" />
            <div className="w-7 h-7 rounded-full bg-brand-green border-2 border-background flex items-center justify-center">
              <Plus size={11} className="text-white" />
            </div>
          </div>
          <span className="text-[#1a3d1a] font-semibold text-sm">98K+</span>
        </div>
        <div className="w-px h-6 bg-gray-300" />
        <div className="flex items-center gap-1.5">
          <Star size={16} className="text-brand-orange" fill="#E86A10" />
          <span className="text-[#1a3d1a] font-semibold text-sm">4.6</span>
        </div>
      </div>

      {/* Bottom 3 images */}
      <div className="mt-auto flex items-end -mx-4">
        <div className="relative flex-1">
          <img
            src={ASSETS.bottomLeft}
            alt="Happy pet owners"
            className="w-full h-auto block animate-photo-reveal delay-800"
          />
        </div>
        <div className="relative" style={{ flex: 1.265 }}>
          <img
            src={ASSETS.bottomCenter}
            alt="Pet with owner"
            className="w-full h-auto block animate-photo-reveal delay-700"
          />
        </div>
        <div className="relative flex-1">
          <img
            src={ASSETS.bottomRight}
            alt="Pet products"
            className="w-full h-auto block animate-photo-reveal delay-900"
          />
        </div>
      </div>
    </div>
  );
}
