import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "../assets/black-profile.png";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float animation-delay-200" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/5 to-transparent rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-slide-up">
              <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-primary font-medium mb-6">
                👋 Welcome to my portfolio
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold mb-6 animate-slide-up animation-delay-200">
              Hi, I'm{" "}
              <span className="gradient-text">Md Anis</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-4 animate-slide-up animation-delay-400">
              CSE Undergraduate | Tech Enthusiast
            </p>
            
            <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 animate-slide-up animation-delay-600">
              Computer Science undergraduate exploring web development, networking, 
              operating systems, and cloud technologies, with a strong interest in core system concepts
               and hands-on learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up animation-delay-600">
              <Button variant="hero" size="lg" asChild>
                <a href="#projects">View My Work</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8 justify-center lg:justify-start animate-fade-in animation-delay-600">
              <a
                href="https://github.com/mdanis25"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg glass-card text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mdanis25/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg glass-card text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.facebook.com/mdanisulislam.anis.716/photos"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg glass-card text-muted-foreground hover:text-primary transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-in">
          <div className="relative">
            <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden gradient-border animate-pulse-glow">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                  <img
                    src={profilePic}
                    alt="Md Anis"
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
            </div>
          </div>
        </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
