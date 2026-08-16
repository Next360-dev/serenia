'use client';
import { useState } from 'react';

const methods = [
  { title: 'Intentional Yoga', desc: 'Deeply conscious, earth-aligned movement to anchor your vitality from the core.', image: 'https://images.pexels.com/photos/4534866/pexels-photo-4534866.jpeg?w=708&h=680&fit=crop' },
  { title: 'Inward Resonance', desc: 'Explorative breathwork and sonic stillness to reset your mental landscape and find peace.', image: 'https://images.pexels.com/photos/7113430/pexels-photo-7113430.jpeg?w=708&h=680&fit=crop' },
  { title: 'Holistic Sustenance', desc: 'Educational circles on mindful consumption and nurturing your physical temple with wisdom.', image: 'https://images.pexels.com/photos/6707692/pexels-photo-6707692.jpeg?w=708&h=680&fit=crop' },
  { title: 'Conscious Mentorship', desc: 'Direct partnership with guides to build psychological grit and emotional fluidity.', image: 'https://images.pexels.com/photos/5496969/pexels-photo-5496969.jpeg?w=708&h=680&fit=crop' },
];

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-xl px-6 bg-neutral-background">
      <div className="max-w-[1368px] mx-auto bg-white p-8 md:p-12 rounded-md grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 min-h-[728px]">
        <div className="flex flex-col justify-between py-6">
          <div className="space-y-6 animate-reveal">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[2px] text-text-secondary">
              <div className="w-2 h-2 rounded-full bg-brand-accent" />
              Breathe. Evolve. Release.
            </div>
            <h2 className="text-4xl md:text-5xl font-medium leading-tight">
              Define your pathway.<br />Empower your future.
            </h2>
          </div>

          <div className="space-y-4 mt-12 md:mt-0">
            {methods.map((method, i) => (
              <div
                key={i}
                className={`accordion-item border-t border-neutral-background pt-4 pb-4 cursor-pointer ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <button className="accordion-title w-full text-left text-2xl font-normal focus:outline-none transition-all">
                  {method.title}
                </button>
                <div className="accordion-content">
                  <p className="text-text-secondary py-2">{method.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[400px] md:h-[680px] rounded-lg overflow-hidden animate-reveal">
          {methods.map((method, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-500 ${
                active === i ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img src={method.image} className="w-full h-full object-cover" alt={method.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
