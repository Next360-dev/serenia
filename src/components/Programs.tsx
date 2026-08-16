'use client';

const galleryImages = [
  { src: 'https://images.pexels.com/photos/6916300/pexels-photo-6916300.jpeg?w=400&h=400&fit=crop', w: 'w-[400px]', h: 'h-[400px]', align: '' },
  { src: 'https://images.pexels.com/photos/7072051/pexels-photo-7072051.jpeg?w=300&h=300&fit=crop', w: 'w-[300px]', h: 'h-[300px]', align: 'self-end' },
  { src: 'https://images.pexels.com/photos/6802935/pexels-photo-6802935.jpeg?w=350&h=500&fit=crop', w: 'w-[350px]', h: 'h-[500px]', align: '' },
  { src: 'https://images.pexels.com/photos/4323341/pexels-photo-4323341.jpeg?w=450&h=400&fit=crop', w: 'w-[450px]', h: 'h-[400px]', align: '' },
  { src: 'https://images.pexels.com/photos/35898529/pexels-photo-35898529.jpeg?w=300&h=300&fit=crop', w: 'w-[300px]', h: 'h-[300px]', align: 'self-center' },
];

export default function Programs() {
  return (
    <>
      {/* Programs Intro */}
      <section id="programs" className="py-xl px-6">
        <div className="max-w-[1368px] mx-auto text-center space-y-6 animate-reveal">
          <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[2px] text-text-secondary">
            <div className="w-2 h-2 rounded-full bg-brand-accent" />
            Disciplines
          </div>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight">Practices that evolve your spirit.</h2>
          <p className="text-xl md:text-2xl text-text-secondary">Discover your rhythm. Commit to your growth.</p>
        </div>
      </section>

      {/* Horizontal Gallery */}
      <section className="pb-xl overflow-hidden">
        <div className="flex gap-4 animate-marquee whitespace-nowrap px-6">
          {[...galleryImages, ...galleryImages].map((img, i) => (
            <div key={i} className={`flex-shrink-0 ${img.w} ${img.h} rounded-md overflow-hidden ${img.align}`}>
              <img src={img.src} className="w-full h-full object-cover" alt="" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
