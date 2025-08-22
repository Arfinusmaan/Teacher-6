import { GraduationCap, Heart, Target } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "Ph.D. in Mathematics Education from Stanford University with research focus on innovative teaching methodologies."
    },
    {
      icon: Heart,
      title: "Passion for Teaching",
      description: "Dedicated to making complex mathematical concepts accessible and engaging for students of all learning styles."
    },
    {
      icon: Target,
      title: "Student Success",
      description: "Committed to helping every student reach their full potential through personalized learning approaches."
    }
  ];

  return (
    <section className="py-20 scroll-section" id="about">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
              <span className="text-primary font-medium">About Me</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              Shaping Tomorrow's <span className="gradient-text">Leaders</span>
            </h2>
            
            <p className="text-lg text-foreground-muted mb-8 leading-relaxed">
              With over 12 years of experience in mathematics and computer science education, 
              I believe that every student has the potential to excel when given the right 
              guidance and innovative teaching methods.
            </p>
            
            <p className="text-lg text-foreground-muted mb-8 leading-relaxed">
              My journey began at MIT where I discovered my passion for both mathematics 
              and education. Since then, I've dedicated my career to developing teaching 
              methodologies that make learning engaging, accessible, and meaningful.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-surface/50 rounded-lg text-sm text-foreground border border-primary/20">
                Mathematics Education
              </span>
              <span className="px-4 py-2 bg-surface/50 rounded-lg text-sm text-foreground border border-secondary/20">
                Computer Science
              </span>
              <span className="px-4 py-2 bg-surface/50 rounded-lg text-sm text-foreground border border-accent/20">
                Curriculum Development
              </span>
              <span className="px-4 py-2 bg-surface/50 rounded-lg text-sm text-foreground border border-primary/20">
                Educational Technology
              </span>
            </div>
          </div>
          
          {/* Right Content - Highlights */}
          <div className="space-y-8 animate-fade-in" style={{animationDelay: '0.3s'}}>
            {highlights.map((highlight, index) => (
              <div 
                key={index} 
                className="glass-card p-6 rounded-2xl hover:scale-105 transition-transform duration-300 animate-scale-in"
                style={{animationDelay: `${0.5 + index * 0.2}s`}}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center">
                      <highlight.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-foreground-muted leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;