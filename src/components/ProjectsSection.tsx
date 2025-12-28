import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  demo?: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    title: "Personal Portfolio",
    description: "My personal portfolio website built with React, Next.js, and Tailwind CSS to showcase projects and skills.",
    image: "💻",
    technologies: ["React", "Next.js", "Tailwind"],
    github: "https://github.com/mdanis25/portfolio",
    demo: "https://mdanis.dev",
    featured: true,
  },
  {
    title: "Task Manager App",
    description: "A simple task management app with CRUD functionality and local storage for tracking personal tasks.",
    image: "✅",
    technologies: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/mdanis25/task-manager",
    demo: "",
    featured: true,
  },
  {
    title: "Blog Platform",
    description: "A learning project to understand Django and DRF by creating a blog platform with REST API endpoints.",
    image: "📝",
    technologies: ["Django", "DRF", "SQLite", "Bootstrap"],
    github: "https://github.com/mdanis25/django-blog",
    demo: "",
    featured: false,
  },
  {
    title: "Weather App",
    description: "A simple weather dashboard using OpenWeather API to fetch and display real-time weather information.",
    image: "🌤️",
    technologies: ["React", "OpenWeather API", "CSS"],
    github: "https://github.com/mdanis25/weather-app",
    demo: "",
    featured: false,
  },
  {
    title: "ChatGPT Clone",
    description: "A ChatGPT clone built using Django and DRF for learning REST API integration and AI interaction.",
    image: "🤖",
    technologies: ["Django", "DRF", "Python"],
    github: "https://github.com/mdanis25/Chatgpt-Clone-Django",
    demo: "",
    featured: true,
  },
  {
    title: "Library API",
    description: "A library management system API built with Django REST Framework to manage books, authors, and users.",
    image: "📚",
    technologies: ["Django", "DRF", "SQLite"],
    github: "https://github.com/mdanis25/Library-API-django-rest_framework",
    demo: "",
    featured: true,
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="glass-card rounded-xl overflow-hidden group hover:scale-[1.02] transition-all duration-300">
      <div className="h-48 bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative overflow-hidden">
        <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
          {project.image}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-50" />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-display font-semibold group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <Folder size={20} className="text-primary" />
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={20} />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">My Work</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            Learning <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These are some of my projects built during my learning journey in web development, Django, REST APIs, and Python.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/mdanis25" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
