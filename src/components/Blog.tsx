import { ArrowRight } from 'lucide-react';

const POSTS = [
  {
    title: 'Choosing the Right Food for Your Puppy',
    excerpt:
      'From breed size to growth stage, here is what actually matters when picking your puppy\'s first dry food.',
    date: 'Jun 12, 2026',
  },
  {
    title: 'Cat Litter 101: Clumping vs Crystal',
    excerpt: 'We compare the most popular litter types stocked in our store so you can pick what suits your cat.',
    date: 'May 28, 2026',
  },
  {
    title: '5 Enrichment Toys Vets Recommend',
    excerpt: 'Keep tails wagging indoors with toys that build confidence and burn energy.',
    date: 'May 09, 2026',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-background px-4 md:px-12 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif-display text-[#1a3d1a] text-4xl md:text-5xl">From the Blog</h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Tips, guides and stories for pet parents, from the Woofy Pets World team.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((post) => (
            <article key={post.title} className="bg-white rounded-2xl p-6 flex flex-col hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-400 mb-2">{post.date}</p>
              <h3 className="font-serif-display text-[#1a3d1a] text-xl mb-2">{post.title}</h3>
              <p className="text-sm text-gray-600 flex-1">{post.excerpt}</p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-brand-green font-medium text-sm hover:gap-2 transition-all">
                Read more
                <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
