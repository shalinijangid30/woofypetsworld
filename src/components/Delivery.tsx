import { Clock, CreditCard, MapPin, ShieldCheck } from 'lucide-react';

const INFO = [
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Orders reach your door in as little as 47 minutes, anywhere in Doha, Qatar.',
  },
  {
    icon: MapPin,
    title: 'Qatar Wide Coverage',
    description: 'We deliver across Doha and greater Qatar, seven days a week.',
  },
  {
    icon: CreditCard,
    title: 'Flexible Payment',
    description: 'Pay by credit or debit card online, or choose cash on delivery.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    description: 'Every order is protected with secure, encrypted payment processing.',
  },
];

export default function Delivery() {
  return (
    <section id="delivery" className="bg-background px-4 md:px-12 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif-display text-[#1a3d1a] text-4xl md:text-5xl">Delivery &amp; Payment</h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Everything your pets love, delivered quickly and paid for however suits you best.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INFO.map(({ icon: Icon, title, description }) => (
            <div key={title} className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="text-brand-green" />
              </div>
              <h3 className="font-semibold text-[#1a3d1a] mb-2">{title}</h3>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-[#1a3d1a] font-semibold">Need help with an order?</p>
            <p className="text-gray-600 text-sm">Our support team is available every day.</p>
          </div>
          <a
            href="tel:+97444302000"
            className="px-6 py-3 rounded-full bg-brand-orange hover:bg-brand-orange-hover transition-colors text-white font-medium whitespace-nowrap"
          >
            Call +974 4430 2000
          </a>
        </div>
      </div>
    </section>
  );
}
