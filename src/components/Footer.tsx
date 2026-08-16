'use client';

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-text-on-dark pt-12 pb-12 px-6">
      <div className="max-w-[1368px] mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-neutral-muted/20 py-12">
          <div className="space-y-6">
            <div className="text-lg font-semibold uppercase tracking-widest">Serenia</div>
            <h2 className="text-4xl font-medium max-w-md">Find your center. Reclaim your vitality.</h2>
            <div className="text-lg opacity-80">
              789 Wellness Way, Suite 500<br />
              Los Angeles, CA 90012<br />
              United States
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-widest opacity-50">Navigation</div>
              <ul className="space-y-2 text-sm font-light">
                <li><a href="/" className="hover:text-brand-accent transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">About Us</a></li>
                <li><a href="#programs" className="hover:text-brand-accent transition-colors">Programs</a></li>
                <li><a href="#schedule" className="hover:text-brand-accent transition-colors">Schedule</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-widest opacity-50">Explore</div>
              <ul className="space-y-2 text-sm font-light">
                <li><a href="#pricing" className="hover:text-brand-accent transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">Journal</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">Community</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-widest opacity-50">Social</div>
              <ul className="space-y-2 text-sm font-light">
                <li><a href="#" className="hover:text-brand-accent transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs opacity-50 tracking-wider">
          <p>&copy; 2025 SERENIA STUDIO. DESIGNED FOR INNER PEACE.</p>
          <p>BUILT WITH LOVE AND ATTENTION TO DETAIL.</p>
        </div>
      </div>
    </footer>
  );
}
