'use client';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="h-screen md:max-h-screen pt-2 md:pt-4 pb-2 md:pb-4 px-3 md:px-6 overflow-hidden">
      <div className="max-w-[1416px] mx-auto bg-neutral-muted rounded-md h-full relative flex flex-col md:flex-row overflow-hidden">
        {/* Hero Text Content */}
        <div className="w-full md:w-1/2 pt-24 pb-8 px-6 md:p-16 flex flex-col justify-center md:justify-end gap-6 md:gap-10 bg-neutral-muted h-[55%] md:h-full">
          <div className="space-y-4 md:space-y-6 max-w-xl animate-reveal reveal-visible">
            <p className="text-sm md:text-xl font-normal text-text-primary">
              Holistic pathways designed for mental focus, physical vitality, and absolute renewal.
            </p>
            <div className="space-y-0 leading-none">
              <h1 className="text-4xl md:text-8xl font-medium tracking-tight">center<span className="text-brand-accent">.</span></h1>
              <h1 className="text-4xl md:text-8xl font-medium tracking-tight">evolve<span className="text-brand-accent">.</span></h1>
              <h1 className="text-4xl md:text-8xl font-medium tracking-tight">transcend<span className="text-brand-accent">.</span></h1>
            </div>
          </div>

          <div className="flex flex-row items-center gap-3 md:gap-4 animate-reveal reveal-visible" style={{ transitionDelay: '0.2s' }}>
            <div className="flex -space-x-3">
              <img src="https://images.pexels.com/photos/2330227/pexels-photo-2330227.jpeg?w=42&h=42&fit=crop" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-neutral-surface object-cover" alt="" />
              <img src="https://images.pexels.com/photos/36203794/pexels-photo-36203794.jpeg?w=42&h=42&fit=crop" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-neutral-surface object-cover" alt="" />
              <img src="https://images.pexels.com/photos/36126948/pexels-photo-36126948.jpeg?w=42&h=42&fit=crop" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-neutral-surface object-cover" alt="" />
            </div>
            <div className="text-[10px] md:text-sm font-light leading-tight">
              <p>Join 2500+ souls in mindfulness.</p>
              <p className="font-medium">Next slot: Evening Flow – 7PM.</p>
            </div>
          </div>
        </div>

        {/* Hero Image Content */}
        <div className="w-full md:w-1/2 relative h-[45%] md:h-full overflow-hidden">
          <img src="https://images.pexels.com/photos/5726030/pexels-photo-5726030.jpeg?w=708&h=876&fit=crop" alt="Holistic transformation" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute bottom-6 left-6 right-6 md:bottom-16 md:left-16 md:right-16 bg-transparent text-text-on-dark space-y-4 md:space-y-8 z-10 animate-reveal reveal-visible" style={{ transitionDelay: '0.4s' }}>
            <p className="text-sm md:text-2xl font-normal leading-tight md:leading-snug max-w-lg">
              Bespoke wellness routines, intentional breathwork, and expert-led sessions tailored to help you thrive.
            </p>
            <div className="flex flex-row gap-2 md:gap-4">
              <a href="#pricing" className="bg-brand-accent text-text-primary px-4 md:px-8 py-2 md:py-3 rounded-capsule text-[10px] md:text-sm font-medium flex items-center gap-1 md:gap-2">
                Begin
                <ArrowRight className="w-3 h-3 md:w-[18px] md:h-[12px]" />
              </a>
              <a href="#programs" className="bg-neutral-background text-text-primary px-4 md:px-8 py-2 md:py-3 rounded-capsule text-[10px] md:text-sm font-medium flex items-center gap-1 md:gap-2">
                Methods
                <ArrowRight className="w-3 h-3 md:w-[18px] md:h-[12px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Curve Graphic */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 hidden md:block">
          <div className="w-[432px] h-24 border-t border-l border-r border-neutral-muted/40 rounded-t-full" />
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-8 border border-neutral-muted rounded-full flex items-center justify-center">
            <ArrowRight className="w-3 h-3 rotate-90" />
          </div>
        </div>
      </div>
    </section>
  );
}
