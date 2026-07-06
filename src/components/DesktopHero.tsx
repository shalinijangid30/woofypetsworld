import { ArrowRight, ArrowUpRight, Play, Plus, Star } from 'lucide-react';
import { ASSETS } from '../constants';
import { scrollToShop } from '../utils/scroll';

const HEADING_LINES = [
  ['Everything'],
  ['Your', 'Pets', 'Love'],
];

export default function DesktopHero() {
  let wordIndex = 0;

  return (
    <div className="hidden lg:block relative flex-1 overflow-hidden">
      {/* Text layer */}
      <div className="relative z-[5] px-12 pt-8 text-center">
        <h1 className="font-serif-display text-[#1a3d1a] text-[clamp(50px,6.2vw,90px)] leading-[0.95] tracking-tight">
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
      <div
        className="absolute top-[50px] left-12 z-20 animate-slide-in-left delay-600"
        style={{ width: 'clamp(160px, 14vw, 260px)' }}
      >
        <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '260 / 257' }}>
          <img src={ASSETS.productCard} alt="Cozy Cat House" className="w-full h-full object-cover" />
          <button
            aria-label="View product"
            onClick={scrollToShop}
            className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-brand-green hover:bg-brand-green-hover transition-colors flex items-center justify-center"
          >
            <ArrowUpRight size={18} className="text-white" />
          </button>
        </div>
        <div className="mt-3">
          <p className="text-gray-700" style={{ fontSize: 'clamp(13px, 1vw, 15px)' }}>
            Cozy Cat House
          </p>
          <p className="text-[#1a3d1a] font-bold" style={{ fontSize: 'clamp(15px, 1.2vw, 18px)' }}>
            182 QR
          </p>
        </div>
      </div>

      {/* Right video card */}
      <div
        className="absolute top-[50px] right-12 z-20 animate-slide-in-right delay-700"
        style={{ width: 'clamp(120px, 10vw, 177px)' }}
      >
        <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '177 / 287' }}>
          <img src={ASSETS.videoCard} alt="Product review video" className="w-full h-full object-cover" />
          <button
            aria-label="Play video"
            className="absolute left-1/2 -translate-x-1/2 bottom-10 w-12 h-12 rounded-full bg-brand-green hover:bg-brand-green-hover transition-colors flex items-center justify-center"
          >
            <Play size={18} className="text-white" fill="white" />
          </button>
        </div>
        <p className="mt-3 text-gray-700 text-center" style={{ fontSize: 'clamp(11px, 0.9vw, 13px)' }}>
          Watch Product Reviews on TikTok and YouTube
        </p>
      </div>

      {/* Bottom 3 images */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end">
        <div className="relative flex-1">
          <img
            src={ASSETS.bottomLeft}
            alt="Happy pet owners"
            className="w-full h-auto block animate-photo-reveal delay-800"
            style={{ maxHeight: 'min(70vh, 55vw)', objectFit: 'cover', width: '100%', marginLeft: 'auto' }}
          />
          <div
            className="absolute left-6 flex items-center gap-3 animate-scale-in delay-1000"
            style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
          >
            <div className="flex items-center -space-x-2">
              <img src={ASSETS.avatar} alt="" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
              <div className="w-9 h-9 rounded-full bg-brand-green border-2 border-white flex items-center justify-center">
                <Plus size={14} className="text-white" />
              </div>
            </div>
            <span className="text-white font-semibold text-lg drop-shadow">98K+</span>
          </div>
        </div>

        <div className="relative" style={{ flex: 1.265 }}>
          <img
            src={ASSETS.bottomCenter}
            alt="Pet with owner"
            className="w-full h-auto block animate-photo-reveal delay-700"
            style={{ width: '100%' }}
          />
          <div
            className="absolute left-0 right-0 flex flex-col items-center gap-4 animate-scale-in delay-1100"
            style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
          >
            <h2 className="text-white font-serif-display text-center drop-shadow" style={{ fontSize: 'clamp(20px, 2vw, 30px)' }}>
              Best Products for Your Pet
            </h2>
            <button
              onClick={scrollToShop}
              className="flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-hover transition-colors text-white font-medium rounded-full px-6 py-3 text-sm"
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
            className="w-full h-auto block animate-photo-reveal delay-900"
            style={{ maxHeight: 'min(70vh, 55vw)', objectFit: 'cover', width: '100%' }}
          />
          <div
            className="absolute right-6 flex items-center gap-2 animate-scale-in delay-1200"
            style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
          >
            <Star size={20} className="text-brand-orange" fill="#E86A10" />
            <span className="text-white font-semibold text-lg drop-shadow">4.6</span>
          </div>
        </div>
      </div>
    </div>
  );
}
