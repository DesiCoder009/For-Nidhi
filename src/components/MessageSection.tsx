const MessageSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-12">
          A Special Message
        </h2>
        <div className="bg-card rounded-lg p-8 md:p-12 shadow-[var(--card-shadow)] border border-border">
          <p className="font-body text-foreground/90 leading-relaxed mb-6">
            Dear Nidhi,
          </p>
          <p className="font-body text-foreground/80 leading-relaxed mb-6">
            On this special Women's Day, I wanted to take a moment to appreciate everything you are. Your kindness, your caring nature, and your sweet personality make every moment special — whether we're working on hackathons, studying together, or just joking around on calls.
          </p>
          <p className="font-body text-foreground/80 leading-relaxed mb-6">
            From our very first hackathon where we were just starting out, to that intense 8-hour sprint where we worked as a real team — it's been an amazing journey. You bring out the best in everyone around you.
          </p>
          <p className="font-body text-foreground/80 leading-relaxed mb-8">
            Thank you for being such a wonderful friend, an amazing teammate, and an incredible person. Your support, your humor, and your genuine care mean the world to me. Here's to many more memories together!
          </p>
          <div className="text-right">
            <p className="font-body text-muted-foreground italic mb-1">With appreciation and friendship,</p>
            <p className="font-display text-xl text-primary font-semibold">Nayansh</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
