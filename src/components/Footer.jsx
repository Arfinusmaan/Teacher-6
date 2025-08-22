import { Heart, BookOpen, Mail, Linkedin, Twitter, Github } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Footer = () => {
  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Teaching Philosophy", href: "#philosophy" },
    { name: "Expertise", href: "#expertise" },
    { name: "Experience", href: "#experience" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" }
  ];

  const resources = [
    { name: "Study Guides", href: "#resources" },
    { name: "Video Lectures", href: "#resources" },
    { name: "Practice Problems", href: "#resources" },
    { name: "Interactive Tools", href: "#resources" },
    { name: "Research Papers", href: "#resources" }
  ];

  const socialLinks = [
    { icon: Mail, href: "mailto:sarah.johnson@stanford.edu", label: "Email" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" }
  ];

  const scrollToSection = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="py-16 bg-background-light border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <BookOpen className="w-8 h-8 text-primary mr-3" />
              <span className="text-2xl font-playfair font-bold gradient-text">
                Dr. Sarah Johnson
              </span>
            </div>
            <p className="text-foreground-muted mb-6 leading-relaxed">
              Inspiring excellence in mathematics education through innovative 
              teaching methodologies and personalized learning approaches.
            </p>
            <div className="flex items-center space-x-4">
              <div className="mr-2 relative">
                <ThemeToggle />
              </div>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-surface/50 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors duration-300 border border-border hover:border-primary/30"
                >
                  <social.icon className="w-5 h-5 text-foreground-muted hover:text-primary" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-foreground-muted hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(resource.href)}
                    className="text-foreground-muted hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {resource.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-foreground-muted">
              <div>
                <div className="font-medium text-foreground mb-1">Office</div>
                <div>Room 382, Building 380</div>
                <div>Stanford University</div>
                <div>Stanford, CA 94305</div>
              </div>
              <div>
                <div className="font-medium text-foreground mb-1">Office Hours</div>
                <div>Tuesday & Thursday</div>
                <div>2:00 PM - 4:00 PM</div>
              </div>
              <div>
                <div className="font-medium text-foreground mb-1">Email</div>
                <a 
                  href="mailto:sarah.johnson@stanford.edu"
                  className="text-primary hover:text-primary-dark transition-colors duration-300"
                >
                  sarah.johnson@stanford.edu
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-foreground-muted text-sm mb-4 md:mb-0">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-secondary mx-1 fill-current" />
              <span>for education</span>
            </div>
            
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-foreground-muted">
              <span>© 2024 Dr. Sarah Johnson. All rights reserved.</span>
              <div className="flex space-x-4">
                <button className="hover:text-primary transition-colors duration-300">
                  Privacy Policy
                </button>
                <button className="hover:text-primary transition-colors duration-300">
                  Terms of Use
                </button>
                <button className="hover:text-primary transition-colors duration-300">
                  Academic Ethics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;