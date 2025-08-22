import { MapPin, Calendar, Award } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      year: "2020 - Present",
      title: "Senior Mathematics Professor",
      institution: "Stanford University",
      location: "Stanford, CA",
      type: "Full-time",
      achievements: [
        "Led curriculum development for advanced mathematics courses",
        "Mentored 50+ graduate students in research projects",
        "Published 15 peer-reviewed papers on educational methodologies"
      ],
      highlight: true
    },
    {
      year: "2017 - 2020",
      title: "Associate Professor",
      institution: "UC Berkeley",
      location: "Berkeley, CA", 
      type: "Full-time",
      achievements: [
        "Developed innovative online learning platforms",
        "Increased student engagement by 40% through interactive methods",
        "Received Excellence in Teaching Award (2019)"
      ]
    },
    {
      year: "2014 - 2017",
      title: "Assistant Professor",
      institution: "MIT",
      location: "Cambridge, MA",
      type: "Full-time",
      achievements: [
        "Pioneered integration of AR/VR in mathematics education",
        "Supervised 20+ undergraduate research projects",
        "Established the Mathematics Learning Lab"
      ]
    },
    {
      year: "2012 - 2014",
      title: "Postdoctoral Researcher",
      institution: "Harvard University",
      location: "Cambridge, MA",
      type: "Research",
      achievements: [
        "Conducted research on adaptive learning algorithms",
        "Collaborated with interdisciplinary teams on EdTech projects",
        "Published groundbreaking work on personalized learning"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background-light scroll-section" id="experience">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <span className="text-primary font-medium">Professional Journey</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Career <span className="gradient-text">Timeline</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            A progressive journey through prestigious institutions, continuously pushing 
            the boundaries of mathematics education and research.
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } animate-slide-up`}
                style={{animationDelay: `${index * 0.2}s`}}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-accent rounded-full border-4 border-background z-10"></div>
                
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}>
                  <div className={`glass-card p-6 rounded-2xl ${
                    exp.highlight ? 'ring-2 ring-primary/30 shadow-glow' : ''
                  } hover:scale-105 transition-all duration-300`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">{exp.year}</span>
                      </div>
                      <span className="px-3 py-1 bg-surface/50 rounded-full text-xs text-foreground-muted border border-primary/20">
                        {exp.type}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {exp.title}
                    </h3>
                    
                    <div className="flex items-center text-foreground-muted mb-4">
                      <span className="font-medium">{exp.institution}</span>
                      <div className="flex items-center ml-4">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <Award className="w-4 h-4 text-secondary mt-1 mr-3 flex-shrink-0" />
                          <span className="text-foreground-muted text-sm leading-relaxed">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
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

export default Experience;