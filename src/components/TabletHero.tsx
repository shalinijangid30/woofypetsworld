import { ArrowRight, ArrowUpRight, Play, Plus, Star } from 'lucide-react';
import { ASSETS } from '../constants';
import { scrollToShop } from '../utils/scroll';

const HEADING_LINES = [
  ['Everything'],
  ['Your', 'Pets', 'Love'],
];

export default function TabletHero() {
  let wordIndex = 0;

  return (
    <div className="hidden md:block lg:hidden relative flex-1 overflow-hidden">
      {/* Text layer */}
      <div className="relative z-[5] px-8 pt-16 text-center">
        <h1 className="font-serif-display text-[#1a3d1a] text-7xl leading-[0.95] tracking-tight">
          {HEADING_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.map((word) => {
                wordIndex += 1;
                const delay = `${200 + wordIndex * 100}ms`;
                return (
                  <span
                    key={word}
                    className="inline-block animate-word-pop mr-[0.25em]"
                    style={{ animationDelay: delay }}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
      </div>

      {/* Left product card */}
      <div className="absolute top-[80px] left-4 z-20 w-[160px] animate-slide-in-left delay-600">
        <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '260 / 257' }}>
          <img src={ASSETS.productCard} alt="Cozy Cat House" className="w-full h-full object-cover" />
          <button
            aria-label="View product"
            onClick={scrollToShop}
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-brand-green hover:bg-brand-green-hover transition-colors flex items-center justify-center"
          >
            <ArrowUpRight size={16} className="text-white" />
          </button>
        </div>
        <div className="mt-3">
          <p className="text-gray-700 text-sm">Cozy Cat House</p>
          <p className="text-[#1a3d1a] font-bold text-base">182 QR</p>
        </div>
      </div>

      {/* Right video card */}
      <div className="absolute top-[80px] right-4 z-20 w-[120px] animate-slide-in-right delay-700">
        <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '177 / 287' }}>
          <img src={ASSETS.videoCard} alt="Product review video" className="w-full h-full object-cover" />
          <button
            aria-label="Play video"
            className="absolute left-1/2 -translate-x-1/2 bottom-8 w-10 h-10 rounded-full bg-brand-green hover:bg-brand-green-hover transition-colors flex items-center justify-center"
          >
            <Play size={16} className="text-white" fill="white" />
          </button>
        </div>
        <p className="mt-3 text-gray-700 text-center text-xs">
          Watch Product Reviews on TikTok and YouTube
        </p>
      </div>

      {/* Bottom 3 images */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end">
        <div className="relative flex-1">
          <img
            src={ASSETS.bottomLeft}
            alt="Happy pet owners"
            className="w-full h-auto block object-cover animate-photo-reveal delay-800"
            style={{ maxHeight: '60vh' }}
          />
          <div
            className="absolute left-4 flex items-center gap-2 animate-scale-in delay-1000"
            style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
          >
            <div className="flex items-center -space-x-2">
              <img src={ASSETS.avatar} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              <div className="w-8 h-8 rounded-full bg-brand-green border-2 border-white flex items-center justify-center">
                <Plus size={12} className="text-white" />
              </div>
            </div>
            <span className="text-white font-semibold drop-shadow">98K+</span>
          </div>
        </div>

        <div className="relative flex-1">
          <img
            src={ASSETS.bottomCenter}
            alt="Pet with owner"
            className="w-full h-auto block object-cover animate-photo-reveal delay-700"
            style={{ maxHeight: '75vh' }}
          />
          <div
            className="absolute left-0 right-0 flex flex-col items-center gap-3 animate-scale-in delay-1100"
            style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
          >
            <h2 className="text-white font-serif-display text-center text-xl drop-shadow">
              Best Products for Your Pet
            </h2>
            <button
              onClick={scrollToShop}
              className="flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-hover transition-colors text-white font-medium rounded-full px-5 py-2.5 text-sm"
            >
              Explore Products
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="relative flex-1">
          <img
            src={ASSETS.bottomRight}
            alt="Pet products"
            className="w-full h-auto block object-cover animate-photo-reveal delay-900"
            style={{ maxHeight: '60vh' }}
          />
          <div
            className="absolute right-4 flex items-center gap-2 animate-scale-in delay-1200"
            style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
          >
            <Star size={18} className="text-brand-orange" fill="#E86A10" />
            <span className="text-white font-semibold drop-shadow">4.6</span>
          </div>
        </div>
      </div>
    </div>
  );
}
