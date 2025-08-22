import { Lightbulb, Users2, Rocket, Brain } from "lucide-react";

const Philosophy = () => {
  const principles = [
    {
      icon: Lightbulb,
      title: "Innovation in Learning",
      description: "Embracing cutting-edge teaching technologies and methodologies to create engaging educational experiences."
    },
    {
      icon: Users2,
      title: "Collaborative Environment",
      description: "Fostering a classroom culture where students learn from each other and build lasting connections."
    },
    {
      icon: Rocket,
      title: "Growth Mindset",
      description: "Encouraging students to view challenges as opportunities for growth and development."
    },
    {
      icon: Brain,
      title: "Critical Thinking",
      description: "Developing analytical skills that extend beyond mathematics into all areas of life."
    }
  ];

  return (
    <section className="py-20 bg-background-light scroll-section" id="philosophy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20 mb-6">
            <span className="text-secondary font-medium">Teaching Philosophy</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            My Educational <span className="gradient-text">Approach</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            Education is not just about transferring knowledge—it's about igniting curiosity, 
            building confidence, and empowering students to become lifelong learners.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((principle, index) => (
            <div 
              key={index}
              className="text-center animate-scale-in"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-accent rounded-2xl mx-auto flex items-center justify-center animate-glow-pulse">
                  <principle.icon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/30 rounded-full"></div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {principle.title}
              </h3>
              
              <p className="text-foreground-muted leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Quote Section */}
        <div className="mt-20 text-center animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div className="glass-card p-8 md:p-12 rounded-3xl max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl font-playfair italic text-foreground mb-6">
              "The best teachers are those who show you where to look, but don't tell you what to see."
            </blockquote>
            <cite className="text-foreground-muted">— Alexandra K. Trenfor</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;