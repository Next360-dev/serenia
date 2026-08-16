'use client';

export default function Newsletter() {
  return (
    <section id="contact" className="py-xl px-6">
      <div className="max-w-[1368px] mx-auto bg-text-primary rounded-t-md p-12 md:p-16 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="space-y-4 text-neutral-surface animate-reveal">
          <h2 className="text-4xl md:text-5xl font-medium">Stay tuned to your soul.</h2>
          <p className="text-xl opacity-70 max-w-sm">Weekly inspiration, wellness protocols, and exclusive early access.</p>
        </div>

        <form className="w-full max-w-md space-y-6 animate-reveal" style={{ transitionDelay: '0.1s' }}>
          <div className="space-y-2">
            <label className="text-sm font-light text-neutral-surface/60">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full bg-transparent border border-neutral-muted/30 rounded-md py-4 px-6 text-neutral-surface focus:outline-none focus:border-brand-accent transition-colors"
            />
          </div>
          <button
            type="submit"
            className="bg-neutral-surface text-text-primary px-12 py-3 rounded-capsule text-sm font-medium hover:bg-brand-accent transition-colors"
          >
            Subscribe Now
          </button>
        </form>
      </div>
    </section>
  );
}
