'use client';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Initiation (Trial)',
    price: '$20',
    period: '/ session',
    desc: 'Begin with zero attachment.',
    features: ['Access to 2 foundational methods', '10-day trial period', 'Private coaching'],
    featured: false,
    cta: 'Start Trial',
    featureMask: [true, true, false],
  },
  {
    name: 'Equilibrium',
    price: '$45',
    period: '/ month',
    desc: 'The golden path for most practitioners.',
    features: ['Unlimited group sessions', 'Full digital library access', 'Priority workshop booking'],
    featured: true,
    cta: 'Embrace Path',
    featureMask: [true, true, true],
  },
  {
    name: 'Transcendent',
    price: '$95',
    period: '/ month',
    desc: 'For those seeking absolute mastery.',
    features: ['Everything in Equilibrium', 'Weekly 1:1 mentorship', 'Customized wellness protocol'],
    featured: false,
    cta: 'Go Premium',
    featureMask: [true, true, true],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-xl px-6">
      <div className="max-w-[1368px] mx-auto space-y-16">
        <div className="text-center space-y-6 animate-reveal">
          <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[2px] text-text-secondary">
            <div className="w-2 h-2 rounded-full bg-brand-accent" />
            Membership
          </div>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight">Select your intentional path.</h2>
          <p className="text-xl text-text-secondary">Flexible intentions to suit your modern lifestyle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`p-12 rounded-md flex flex-col justify-between gap-12 animate-reveal ${
                plan.featured
                  ? 'bg-text-primary text-neutral-surface shadow-xl relative'
                  : 'bg-neutral-surface'
              }`}
              style={{ transitionDelay: `${(i + 1) * 0.1}s` }}
            >
              {plan.featured && (
                <div className="absolute top-6 right-6 bg-neutral-surface text-text-primary text-[10px] uppercase font-bold px-3 py-1 rounded-md">
                  Popular
                </div>
              )}

              <div className="space-y-6">
                <h3 className="text-2xl font-normal">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-medium">{plan.price}</span>
                  <span className={plan.featured ? 'text-neutral-muted' : 'text-text-secondary'}>{plan.period}</span>
                </div>
                <p className="text-sm opacity-70">{plan.desc}</p>
                <hr className={plan.featured ? 'border-neutral-muted/20' : 'border-neutral-background'} />
                <ul className="space-y-4 text-sm font-light">
                  {plan.features.map((feat, j) => (
                    <li key={j} className={`flex items-center gap-3 ${plan.featureMask[j] ? '' : 'opacity-30'}`}>
                      <Check className={`w-4 h-4 ${plan.featured ? 'text-brand-accent' : ''}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#"
                className={`py-4 rounded-capsule text-center text-sm font-medium hover:opacity-90 transition-all ${
                  plan.featured
                    ? 'bg-brand-accent text-text-primary'
                    : 'bg-text-primary text-neutral-surface'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
