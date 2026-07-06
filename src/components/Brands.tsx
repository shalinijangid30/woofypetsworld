const BRANDS = [
  'Royal Canin',
  "Hill's Science Plan",
  'Pro Plan',
  'Acana',
  'Orijen',
  'Taste Of The Wild',
  'Farmina N&D',
  'Kit Cat',
  'Vitakraft',
  'Catit',
  'Diamond Natural',
  'Bravecto',
  'Alpha Spirit',
  'Schesir',
  'Beaphar',
  'Sanicat',
];

export default function Brands() {
  return (
    <section id="brands" className="bg-white px-4 md:px-12 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif-display text-[#1a3d1a] text-4xl md:text-5xl">Brands We Carry</h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Trusted names in pet nutrition and care, all stocked in our Woofy Pets World catalog.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="bg-background rounded-2xl py-8 px-4 flex items-center justify-center text-center hover:shadow-md transition-shadow"
            >
              <span className="font-serif-display text-[#1a3d1a] text-lg">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
