import { Calculator, Code, Database, PieChart, BookOpen, Laptop } from "lucide-react";

const Expertise = () => {
  const subjects = [
    {
      icon: Calculator,
      title: "Advanced Mathematics",
      level: "Expert",
      topics: ["Calculus", "Linear Algebra", "Statistics", "Discrete Mathematics"],
      color: "primary"
    },
    {
      icon: Code,
      title: "Programming Languages",
      level: "Expert", 
      topics: ["Python", "JavaScript", "Java", "C++"],
      color: "secondary"
    },
    {
      icon: Database,
      title: "Data Science",
      level: "Advanced",
      topics: ["Machine Learning", "Data Analysis", "SQL", "R"],
      color: "accent"
    },
    {
      icon: PieChart,
      title: "Applied Statistics",
      level: "Expert",
      topics: ["Probability Theory", "Statistical Modeling", "Data Visualization"],
      color: "primary"
    },
    {
      icon: BookOpen,
      title: "Curriculum Design",
      level: "Expert",
      topics: ["Learning Objectives", "Assessment Design", "Educational Technology"],
      color: "secondary"
    },
    {
      icon: Laptop,
      title: "Ed-Tech Integration",
      level: "Advanced",
      topics: ["LMS Management", "Interactive Tools", "Virtual Classrooms"],
      color: "accent"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: "border-primary/30 bg-primary/10 text-primary",
      secondary: "border-secondary/30 bg-secondary/10 text-secondary", 
      accent: "border-accent/30 bg-accent/10 text-accent"
    };
    return colors[color] || colors.primary;
  };

  return (
    <section className="py-20 scroll-section" id="expertise">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/20 mb-6">
            <span className="text-accent font-medium">Areas of Expertise</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Subject <span className="gradient-text">Mastery</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            Deep expertise across mathematics, computer science, and educational technology, 
            with a focus on bridging theoretical concepts with practical applications.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((subject, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${getColorClasses(subject.color)}`}>
                  <subject.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{subject.title}</h3>
                  <span className={`text-sm font-medium ${getColorClasses(subject.color).split(' ')[2]}`}>
                    {subject.level}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                {subject.topics.map((topic, topicIndex) => (
                  <div key={topicIndex} className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 ${getColorClasses(subject.color).split(' ')[1]}`}></div>
                    <span className="text-foreground-muted text-sm">{topic}</span>
                  </div>
                ))}
              </div>
              
              {/* Progress indicator */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-foreground-subtle">Proficiency</span>
                  <span className="text-xs text-foreground-subtle">
                    {subject.level === 'Expert' ? '95%' : '85%'}
                  </span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getColorClasses(subject.color).split(' ')[1]}`}
                    style={{width: subject.level === 'Expert' ? '95%' : '85%'}}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;