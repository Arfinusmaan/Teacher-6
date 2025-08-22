import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Alex Chen",
      role: "Former Student, Now Software Engineer at Google",
      image: "👨‍💻",
      rating: 5,
      quote: "Dr. Johnson's teaching methodology completely transformed my understanding of mathematics. Her ability to connect abstract concepts to real-world applications made learning both engaging and practical."
    },
    {
      name: "Maria Rodriguez",
      role: "Graduate Student, MIT",
      image: "👩‍🎓",
      rating: 5,
      quote: "The personalized attention and innovative teaching methods Dr. Johnson employs created an environment where I could thrive. Her mentorship has been invaluable to my academic journey."
    },
    {
      name: "Dr. James Wilson",
      role: "Department Head, UC Berkeley",
      image: "👨‍🏫",
      rating: 5,
      quote: "Dr. Johnson's contributions to mathematics education are remarkable. Her research-backed teaching approaches have influenced curriculum development across multiple institutions."
    },
    {
      name: "Sarah Kim",
      role: "High School Teacher",
      image: "👩‍🏫",
      rating: 5,
      quote: "As a fellow educator, I deeply admire Dr. Johnson's commitment to student success. Her workshops on innovative teaching methods have greatly enhanced my own classroom practices."
    },
    {
      name: "Michael Brown",
      role: "Former Student, Data Scientist",
      image: "👨‍💼",
      rating: 5,
      quote: "Dr. Johnson didn't just teach mathematics; she taught us how to think critically and approach problems systematically. These skills have been fundamental to my career success."
    },
    {
      name: "Emily Davis",
      role: "PhD Candidate, Stanford",
      image: "👩‍🔬",
      rating: 5,
      quote: "Under Dr. Johnson's guidance, I discovered my passion for educational research. Her mentorship style encourages independent thinking while providing essential support."
    }
  ];

  return (
    <section className="py-20 scroll-section" id="testimonials">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20 mb-6">
            <span className="text-secondary font-medium">Student Voices</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            What Students <span className="gradient-text">Say</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            The greatest measure of teaching success lies in the achievements and 
            growth of students who've been inspired to reach new heights.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              {/* Quote Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                  <Quote className="w-6 h-6 text-white" />
                </div>
              </div>
              
              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-5 h-5 text-secondary fill-current" />
                ))}
              </div>
              
              {/* Quote */}
              <blockquote className="text-foreground-muted text-center mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </blockquote>
              
              {/* Author */}
              <div className="text-center border-t border-border pt-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <h4 className="font-semibold text-foreground mb-1">{testimonial.name}</h4>
                <p className="text-sm text-foreground-muted">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">98%</div>
            <div className="text-foreground-muted text-sm">Student Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">4.9/5</div>
            <div className="text-foreground-muted text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">500+</div>
            <div className="text-foreground-muted text-sm">Students Taught</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">95%</div>
            <div className="text-foreground-muted text-sm">Pass Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;