const photos = [
  { src: "/images/photo1.png", caption: "Team Hackathon - Peace signs and good vibes! 🎉" },
  { src: "/images/photo2.png", caption: "Tea time breaks - The fuel for our coding sessions! ☕" },
  { src: "/images/photo3.png", caption: "Great times together 😊" },
  { src: "/images/photo4.png", caption: "Spidey mode activated! 🕷️" },
  { src: "/images/photo5.png", caption: "Always bringing positive energy! 💪" },
];

const GallerySection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-3">
          Our Journey in Pictures
        </h2>
        <p className="font-body text-muted-foreground text-center mb-12">
          Memories captured, moments cherished
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden shadow-[var(--card-shadow)] border border-border bg-card hover:shadow-[var(--glow)] transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-muted/40">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end justify-center">
                  <p className="font-body text-sm text-primary-foreground p-4 text-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
