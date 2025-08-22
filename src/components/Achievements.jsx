import { Trophy, Medal, BookOpen, Users, Star, Award } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Excellence in Teaching Award",
      year: "2023",
      organization: "Stanford University",
      description: "Recognized for outstanding contribution to mathematics education and student engagement.",
      category: "Teaching"
    },
    {
      icon: Medal,
      title: "Outstanding Educator of the Year",
      year: "2022",
      organization: "National Education Association",
      description: "Honored for innovative teaching methodologies and significant impact on student learning.",
      category: "Recognition"
    },
    {
      icon: BookOpen,
      title: "Best Research Paper",
      year: "2021",
      organization: "International Conference on Mathematics Education",
      description: "Awarded for groundbreaking research on adaptive learning algorithms in mathematics.",
      category: "Research"
    },
    {
      icon: Users,
      title: "Mentor of the Year",
      year: "2021",
      organization: "UC Berkeley",
      description: "Recognized for exceptional mentorship of graduate students and early-career researchers.",
      category: "Mentorship"
    },
    {
      icon: Star,
      title: "Innovation in Education Grant",
      year: "2020",
      organization: "National Science Foundation",
      description: "Received $250,000 grant for developing AR/VR applications in mathematics education.",
      category: "Grant"
    },
    {
      icon: Award,
      title: "Distinguished Alumni Award",
      year: "2019",
      organization: "MIT",
      description: "Honored by alma mater for significant contributions to the field of education.",
      category: "Alumni"
    }
  ];

  const stats = [
    { number: "15", label: "Awards Won", icon: Trophy },
    { number: "25", label: "Research Papers", icon: BookOpen },
    { number: "5", label: "Teaching Grants", icon: Star },
    { number: "50+", label: "Students Mentored", icon: Users }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      Teaching: "primary",
      Recognition: "secondary", 
      Research: "accent",
      Mentorship: "primary",
      Grant: "secondary",
      Alumni: "accent"
    };
    return colors[category] || "primary";
  };

  const getColorClasses = (color) => {
    const classes = {
      primary: "bg-primary/10 text-primary border-primary/20",
      secondary: "bg-secondary/10 text-secondary border-secondary/20",
      accent: "bg-accent/10 text-accent border-accent/20"
    };
    return classes[color] || classes.primary;
  };

  return (
    <section className="py-20 bg-background-light scroll-section" id="achievements">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/20 mb-6">
            <span className="text-accent font-medium">Recognition & Achievements</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Awards & <span className="gradient-text">Honors</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            Recognition from peers and institutions for dedication to educational excellence 
            and innovative contributions to mathematics education.
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="w-16 h-16 bg-gradient-accent rounded-2xl mx-auto mb-4 flex items-center justify-center animate-glow-pulse">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-foreground-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center">
                  <achievement.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-foreground">{achievement.year}</div>
                  <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getColorClasses(getCategoryColor(achievement.category))}`}>
                    {achievement.category}
                  </div>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {achievement.title}
              </h3>
              
              <p className="text-sm font-medium text-primary mb-3">
                {achievement.organization}
              </p>
              
              <p className="text-foreground-muted text-sm leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="mt-16 text-center animate-fade-in" style={{animationDelay: '1s'}}>
          <div className="glass-card p-8 rounded-3xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-4">
              Ready to Learn with an Award-Winning Educator?
            </h3>
            <p className="text-foreground-muted mb-6">
              Join hundreds of students who have achieved academic excellence under my guidance.
            </p>
            <button className="px-8 py-4 bg-gradient-accent text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-300 shadow-glow">
              Start Your Learning Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;