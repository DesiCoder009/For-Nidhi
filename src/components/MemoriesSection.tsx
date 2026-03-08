import { Code2, Timer, BookOpen, Phone } from "lucide-react";

const memories = [
  {
    icon: Code2,
    title: "Our First Hackathon",
    description: "Our first hackathon together where we went home and came back the next day. Building something with you was so much fun — from coding to all the laughter in between!",
    bg: "bg-[hsl(270,80%,92%)]",
  },
  {
    icon: Timer,
    title: "8-Hour Sprint",
    description: "That intense 8-hour hackathon where we worked together as a team. Your dedication and problem-solving skills were impressive, and we had a blast throughout!",
    bg: "bg-[hsl(340,70%,92%)]",
  },
  {
    icon: BookOpen,
    title: "Study Sessions",
    description: "Studying together, helping each other understand concepts, and making learning actually enjoyable. You make everything better!",
    bg: "bg-[hsl(150,60%,90%)]",
  },
  {
    icon: Phone,
    title: "Fun Calls",
    description: "All our calls filled with jokes, laughter, and random conversations. Every chat with you brightens my day.",
    bg: "bg-[hsl(50,80%,90%)]",
  },
];

const MemoriesSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-3">
          Our Memories Together
        </h2>
        <p className="font-body text-muted-foreground text-center mb-12">
          Every moment we've shared has been special
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {memories.map((memory) => (
            <div
              key={memory.title}
              className={`${memory.bg} rounded-2xl p-8 transition-shadow duration-300`}
            >
              <div className="w-14 h-14 rounded-xl bg-card flex items-center justify-center mb-6 shadow-sm">
                <memory.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {memory.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {memory.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoriesSection;
