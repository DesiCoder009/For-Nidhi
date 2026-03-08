import { Heart } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import MessageSection from "@/components/MessageSection";
import MemoriesSection from "@/components/MemoriesSection";
import GallerySection from "@/components/GallerySection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <MessageSection />
      <MemoriesSection />
      <GallerySection />
      <footer className="py-12 text-center bg-[hsl(330,60%,94%)]">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Heart className="w-5 h-5 text-primary/40" />
          <p className="font-body text-lg text-foreground">
            Made with love for an amazing friend
          </p>
          <Heart className="w-5 h-5 text-primary/40" />
        </div>
        <p className="font-body text-sm text-muted-foreground italic">
          Women's Day 2026
        </p>
      </footer>
    </main>
  );
};

export default Index;
