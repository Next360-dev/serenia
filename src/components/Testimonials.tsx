'use client';

export default function Testimonials() {
  return (
    <section className="py-xl px-6 bg-neutral-background">
      <div className="max-w-[1368px] mx-auto relative rounded-md overflow-hidden h-[600px] flex items-center justify-center text-center px-12">
        <img src="https://images.pexels.com/photos/4325461/pexels-photo-4325461.jpeg?w=1368&h=615&fit=crop" className="absolute inset-0 w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 space-y-8 animate-reveal">
          <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[2px] text-neutral-surface">
            <div className="w-2 h-2 rounded-full bg-brand-accent" />
            Community Voice
          </div>

          <blockquote className="text-3xl md:text-5xl font-light text-neutral-surface leading-tight max-w-3xl mx-auto italic">
            &ldquo;Serenia transformed my daily cadence—I&apos;ve found a reservoir of strength and quietude I never knew existed within me.&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <img src="https://images.pexels.com/photos/749091/pexels-photo-749091.jpeg?w=48&h=48&fit=crop" className="w-12 h-12 rounded-full border-2 border-brand-accent object-cover" alt="" />
            <div className="text-left text-neutral-surface">
              <p className="font-medium text-lg">Maya Sterling</p>
              <p className="text-sm opacity-70">Dedicated Member – Earth Flow Program</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
