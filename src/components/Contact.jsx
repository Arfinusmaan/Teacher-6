import { Mail, Phone, MapPin, Calendar, Send, MessageSquare, Clock } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "sarah.johnson@stanford.edu",
      description: "Best for detailed inquiries and formal communications",
      action: "Send Email",
      color: "primary"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (650) 123-4567",
      description: "Available during office hours for urgent matters",
      action: "Call Now",
      color: "secondary"
    },
    {
      icon: MessageSquare,
      title: "Office Chat",
      value: "Stanford Faculty Portal",
      description: "Quick questions and informal discussions",
      action: "Start Chat",
      color: "accent"
    },
    {
      icon: Calendar,
      title: "Office Hours",
      value: "Tue & Thu, 2-4 PM",
      description: "In-person meetings and detailed consultations",
      action: "Book Appointment",
      color: "primary"
    }
  ];

  const officeInfo = {
    building: "Mathematics Department",
    room: "Room 382, Building 380",
    address: "Stanford University, Stanford, CA 94305",
    hours: [
      { day: "Monday", time: "By Appointment" },
      { day: "Tuesday", time: "2:00 PM - 4:00 PM" },
      { day: "Wednesday", time: "By Appointment" },
      { day: "Thursday", time: "2:00 PM - 4:00 PM" },
      { day: "Friday", time: "By Appointment" }
    ]
  };

  const getColorClasses = (color) => {
    const classes = {
      primary: "bg-primary/10 border-primary/20 text-primary hover:bg-primary/20",
      secondary: "bg-secondary/10 border-secondary/20 text-secondary hover:bg-secondary/20",
      accent: "bg-accent/10 border-accent/20 text-accent hover:bg-accent/20"
    };
    return classes[color] || classes.primary;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted");
  };

  return (
    <section className="py-20 scroll-section" id="contact">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/20 mb-6">
            <span className="text-accent font-medium">Get In Touch</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            Whether you're a student seeking guidance, a fellow educator interested in collaboration, 
            or someone passionate about mathematics education, I'd love to hear from you.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-6 animate-fade-in">
              How to Reach Me
            </h3>
            
            {contactMethods.map((method, index) => (
              <div 
                key={index}
                className={`glass-card p-4 rounded-xl hover:scale-105 transition-all duration-300 animate-scale-in`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(method.color)}`}>
                    <method.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{method.title}</h4>
                    <p className="text-sm font-medium text-primary mb-1">{method.value}</p>
                    <p className="text-xs text-foreground-muted mb-3">{method.description}</p>
                    <button className={`text-xs font-medium px-3 py-1 rounded-lg border transition-colors duration-300 ${getColorClasses(method.color)}`}>
                      {method.action}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Office Information */}
            <div className="glass-card p-6 rounded-xl mt-8 animate-fade-in" style={{animationDelay: '0.5s'}}>
              <div className="flex items-center mb-4">
                <MapPin className="w-5 h-5 text-primary mr-3" />
                <h4 className="font-semibold text-foreground">Office Location</h4>
              </div>
              <div className="space-y-2 text-sm text-foreground-muted">
                <p className="font-medium">{officeInfo.building}</p>
                <p>{officeInfo.room}</p>
                <p>{officeInfo.address}</p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center mb-3">
                  <Clock className="w-4 h-4 text-secondary mr-2" />
                  <span className="text-sm font-medium text-foreground">Office Hours</span>
                </div>
                <div className="space-y-1">
                  {officeInfo.hours.map((schedule, index) => (
                    <div key={index} className="flex justify-between text-xs">
                      <span className="text-foreground-muted">{schedule.day}</span>
                      <span className="text-foreground-subtle">{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2 animate-slide-up" style={{animationDelay: '0.3s'}}>
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-playfair font-bold text-foreground mb-6">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name
                    </label>
                    <input 
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <input 
                      type="email"
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300">
                    <option>Academic Inquiry</option>
                    <option>Research Collaboration</option>
                    <option>Speaking Engagement</option>
                    <option>Tutoring Request</option>
                    <option>General Question</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea 
                    rows={6}
                    placeholder="Tell me about your inquiry or how I can help you..."
                    className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300 resize-none"
                    required
                  />
                </div>
                
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="newsletter"
                    className="w-4 h-4 text-primary bg-surface border border-border rounded focus:ring-primary"
                  />
                  <label htmlFor="newsletter" className="ml-3 text-sm text-foreground-muted">
                    Subscribe to my newsletter for educational updates and resources
                  </label>
                </div>
                
                <button 
                  type="submit"
                  className="w-full md:w-auto px-8 py-4 bg-gradient-accent text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-300 shadow-glow flex items-center justify-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Response Time Notice */}
        <div className="mt-12 text-center animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div className="inline-flex items-center px-6 py-3 bg-primary/10 rounded-full border border-primary/20">
            <Clock className="w-4 h-4 text-primary mr-2" />
            <span className="text-primary text-sm font-medium">
              I typically respond within 24-48 hours
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;