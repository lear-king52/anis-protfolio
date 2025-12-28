import { Code, Coffee, Rocket, Heart, Database } from "lucide-react";

const AboutSection = () => {

    const highlights = [
    { icon: Code, label: "Programming Skills", description: "Exploring C, C++, Python" },
    { icon: Rocket, label: "Web Development", description: "Learning Django, DRF, FastAPI" },
    { icon: Database, label: "Databases", description: "Working with MySQL & MongoDB" },
    { icon: Heart, label: "Passionate Learner", description: "Building projects and experimenting" },
  ];
 

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-medium mb-4 block">About Me</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
          Passionate Learner &{" "}
          <span className="gradient-text">Problem Solver</span>
        </h2>

          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hello! I’m Md Anis, a CSE undergraduate with interests in web development, networking, operating systems, and cloud computing. I focus on building a strong foundation in core computer science concepts while developing practical skills through hands-on learning.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey into technology began with curiosity about how systems and the internet work behind the scenes. Since then, I’ve been exploring web technologies, networking fundamentals, and system-level concepts that power modern applications.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I’m not studying or coding, you’ll find me learning new technologies, reading tech blogs, or experimenting with small projects to strengthen my understanding.
            </p>

            {/* Quick Facts */}
            
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 hover:scale-105 transition-transform duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:animate-pulse-glow">
                  <item.icon size={24} className="text-primary-foreground" />
                </div>
                <h4 className="text-xl font-display font-semibold mb-2">
                  {item.label}
                </h4>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
