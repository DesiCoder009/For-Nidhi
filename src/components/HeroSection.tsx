import { Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src="/images/hero-flowers.jpg"
        alt="Beautiful tulips"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-4 drop-shadow-lg flex items-center gap-4">
          <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-accent animate-spin-slow" />
          Happy Women's Day
          <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-accent animate-spin-slow" />
        </h1>
        <p className="font-body text-xl md:text-2xl text-primary-foreground/90 italic drop-shadow">
          To my special friend
        </p>
        <p className="font-body text-lg text-primary-foreground/70 mt-4 drop-shadow">
          March 8, 2026
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
