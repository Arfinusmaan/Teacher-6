import { Zap, Target, Puzzle, Gamepad2, Video, Users } from "lucide-react";

const Methods = () => {
  const methods = [
    {
      icon: Zap,
      title: "Interactive Learning",
      description: "Hands-on activities and real-time problem-solving sessions that keep students actively engaged throughout the learning process.",
      features: ["Live coding sessions", "Interactive whiteboards", "Real-time collaboration"],
      color: "primary"
    },
    {
      icon: Target,
      title: "Personalized Approach",
      description: "Tailored learning paths based on individual student needs, learning styles, and academic goals for optimal outcomes.",
      features: ["Individual assessments", "Custom learning plans", "Progress tracking"],
      color: "secondary"
    },
    {
      icon: Puzzle,
      title: "Problem-Based Learning",
      description: "Students learn through solving real-world problems, fostering critical thinking and practical application skills.",
      features: ["Case studies", "Project-based assignments", "Industry challenges"],
      color: "accent"
    },
    {
      icon: Gamepad2,
      title: "Gamification",
      description: "Educational games and interactive challenges that make learning mathematics fun and competitive.",
      features: ["Math competitions", "Achievement badges", "Leaderboards"],
      color: "primary"
    },
    {
      icon: Video,
      title: "Multimedia Integration",
      description: "Rich multimedia content including animations, simulations, and virtual reality experiences for complex concepts.",
      features: ["3D visualizations", "AR/VR experiences", "Video tutorials"],
      color: "secondary"
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Peer-to-peer learning environments where students work together to solve problems and share knowledge.",
      features: ["Group projects", "Peer tutoring", "Study circles"],
      color: "accent"
    }
  ];

  const getColorClasses = (color) => {
    const classes = {
      primary: "bg-primary/10 border-primary/20 text-primary",
      secondary: "bg-secondary/10 border-secondary/20 text-secondary",
      accent: "bg-accent/10 border-accent/20 text-accent"
    };
    return classes[color] || classes.primary;
  };

  return (
    <section className="py-20 scroll-section" id="methods">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <span className="text-primary font-medium">Teaching Methodology</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Innovative <span className="gradient-text">Methods</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            Cutting-edge teaching methodologies that blend traditional pedagogical principles 
            with modern technology to create engaging and effective learning experiences.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {methods.map((method, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 animate-scale-in"
              style={{animationDelay: `${index * 0.15}s`}}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${getColorClasses(method.color)}`}>
                  <method.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{method.title}</h3>
              </div>
              
              <p className="text-foreground-muted mb-6 leading-relaxed">
                {method.description}
              </p>
              
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground-subtle uppercase tracking-wide">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {method.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-3 ${getColorClasses(method.color).split(' ')[0]}`}></div>
                      <span className="text-foreground-muted text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        {/* Methodology Philosophy */}
        <div className="mt-20 animate-fade-in" style={{animationDelay: '1s'}}>
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-playfair font-bold text-foreground mb-6">
                  The Science Behind <span className="gradient-text">Effective Learning</span>
                </h3>
                <p className="text-foreground-muted leading-relaxed mb-6">
                  My teaching methodology is grounded in educational research and cognitive science. 
                  Each approach is carefully selected based on proven effectiveness in enhancing 
                  student comprehension, retention, and application of mathematical concepts.
                </p>
                <p className="text-foreground-muted leading-relaxed">
                  By combining multiple learning modalities—visual, auditory, kinesthetic, and 
                  social—students develop a deeper understanding that extends beyond rote memorization 
                  to true conceptual mastery.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mr-4">
                    <span className="text-2xl font-bold text-white">85%</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Improved Comprehension</div>
                    <div className="text-sm text-foreground-muted">Using interactive methods</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mr-4">
                    <span className="text-2xl font-bold text-white">92%</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Student Engagement</div>
                    <div className="text-sm text-foreground-muted">Through gamification</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mr-4">
                    <span className="text-2xl font-bold text-white">78%</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Knowledge Retention</div>
                    <div className="text-sm text-foreground-muted">With multimedia integration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methods;