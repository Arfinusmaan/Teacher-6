import { ChevronDown, BookOpen, Users, Award } from "lucide-react";

const Hero = () => {
  const stats = [
    { icon: BookOpen, value: "12+", label: "Years Teaching" },
    { icon: Users, value: "500+", label: "Students Taught" },
    { icon: Award, value: "15+", label: "Awards Won" },
  ];

  const scrollToNext = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden scroll-section bg-white" id="hero">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl float" style={{animationDelay: '2s'}}></div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-block px-4 py-2 bg-surface/50 backdrop-blur-sm rounded-full border border-primary/20 mb-6">
              <span className="text-primary font-medium">Educational Excellence</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight">
              <span className="gradient-text">Dr. Sarah</span><br />
              <span className="text-foreground">Johnson</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground-muted mb-8 max-w-2xl">
              Inspiring minds, shaping futures. Mathematics & Computer Science educator 
              passionate about innovative teaching methodologies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="px-8 py-4 bg-gradient-accent text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-300 shadow-glow">
                Explore My Work
              </button>
              <button className="px-8 py-4 border border-primary/30 text-primary hover:bg-primary/10 rounded-xl transition-colors duration-300">
                Download CV
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center animate-scale-in" style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 rounded-xl mb-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-foreground-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Content - Profile Image */}
          <div className="relative animate-fade-in" style={{animationDelay: '0.5s'}}>
            <div className="relative w-full max-w-lg mx-auto">
              <div className="aspect-square bg-gradient-card rounded-3xl p-8 glass-card">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-primary/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Users className="w-16 h-16 text-primary" />
                    </div>
                    <p className="text-foreground-muted">Professional Portrait</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary/20 rounded-2xl float backdrop-blur-sm border border-secondary/30"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-xl float backdrop-blur-sm border border-accent/30" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToNext}>
        <ChevronDown className="w-6 h-6 text-foreground-muted" />
      </div>
    </section>
  );
};

export default Hero;