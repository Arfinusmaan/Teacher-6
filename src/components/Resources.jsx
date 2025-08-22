import { BookOpen, Download, Video, FileText, Calculator, Code, ExternalLink } from "lucide-react";

const Resources = () => {
  const resourceCategories = [
    {
      icon: BookOpen,
      title: "Study Guides",
      count: "25+",
      description: "Comprehensive guides covering advanced mathematics topics",
      items: [
        "Calculus Fundamentals",
        "Linear Algebra Essentials", 
        "Statistics & Probability",
        "Discrete Mathematics"
      ],
      color: "primary"
    },
    {
      icon: Video,
      title: "Video Lectures",
      count: "50+", 
      description: "Recorded lectures and tutorials available 24/7",
      items: [
        "Concept Explanations",
        "Problem-Solving Sessions",
        "Exam Preparation",
        "Interactive Workshops"
      ],
      color: "secondary"
    },
    {
      icon: FileText,
      title: "Practice Problems",
      count: "500+",
      description: "Curated problem sets with detailed solutions",
      items: [
        "Beginner Level",
        "Intermediate Challenges",
        "Advanced Problems", 
        "Competition Prep"
      ],
      color: "accent"
    },
    {
      icon: Calculator,
      title: "Interactive Tools",
      count: "15+",
      description: "Online calculators and visualization tools",
      items: [
        "Graphing Calculator",
        "Matrix Operations",
        "Statistical Analysis",
        "3D Visualizations"
      ],
      color: "primary"
    },
    {
      icon: Code,
      title: "Code Examples",
      count: "100+",
      description: "Programming implementations of mathematical concepts",
      items: [
        "Python Notebooks",
        "R Scripts",
        "MATLAB Code",
        "JavaScript Demos"
      ],
      color: "secondary"
    }
  ];

  const recentPublications = [
    {
      title: "Adaptive Learning Algorithms in Mathematics Education",
      journal: "Journal of Educational Technology",
      year: "2023",
      type: "Research Paper"
    },
    {
      title: "Virtual Reality Applications in Calculus Teaching",
      journal: "International Conference on EdTech",
      year: "2023",
      type: "Conference Paper"
    },
    {
      title: "Personalized Learning Paths for STEM Education",
      journal: "Educational Research Quarterly",
      year: "2022",
      type: "Research Paper"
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
    <section className="py-20 bg-background-light scroll-section" id="resources">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20 mb-6">
            <span className="text-secondary font-medium">Learning Resources</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Educational <span className="gradient-text">Materials</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            A comprehensive collection of educational resources designed to support 
            student learning both inside and outside the classroom.
          </p>
        </div>
        
        {/* Resource Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {resourceCategories.map((category, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getColorClasses(category.color)}`}>
                  <category.icon className="w-6 h-6" />
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${getColorClasses(category.color)}`}>
                  {category.count}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {category.title}
              </h3>
              
              <p className="text-foreground-muted mb-4 text-sm leading-relaxed">
                {category.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 ${getColorClasses(category.color).split(' ')[0]}`}></div>
                    <span className="text-foreground-muted text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-xl font-medium transition-colors duration-300 flex items-center justify-center ${getColorClasses(category.color)} hover:opacity-80`}>
                <Download className="w-4 h-4 mr-2" />
                Access Resources
              </button>
            </div>
          ))}
        </div>
        
        {/* Recent Publications */}
        <div className="animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-playfair font-bold text-foreground mb-4">
              Recent <span className="gradient-text">Publications</span>
            </h3>
            <p className="text-foreground-muted max-w-2xl mx-auto">
              Latest research contributions to the field of mathematics education and pedagogy.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {recentPublications.map((publication, index) => (
              <div 
                key={index}
                className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">{publication.year}</div>
                    <div className="text-xs text-accent">{publication.type}</div>
                  </div>
                </div>
                
                <h4 className="font-semibold text-foreground mb-2 leading-tight">
                  {publication.title}
                </h4>
                
                <p className="text-sm text-foreground-muted mb-4">
                  {publication.journal}
                </p>
                
                <button className="flex items-center text-primary hover:text-primary-dark transition-colors duration-300 text-sm font-medium">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Read Paper
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Newsletter Signup */}
        <div className="mt-20 text-center animate-slide-up" style={{animationDelay: '1.2s'}}>
          <div className="glass-card p-8 md:p-12 rounded-3xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-4">
              Stay Updated with New Resources
            </h3>
            <p className="text-foreground-muted mb-8">
              Get notified when new educational materials, research papers, and teaching resources are available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-6 py-3 bg-gradient-accent text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;