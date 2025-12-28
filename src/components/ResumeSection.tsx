import { Download, GraduationCap, Award, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

const experience: TimelineItem[] = [
  {
    title: "Personal & Learning Projects",
    organization: "Self-Learning",
    period: "2024 - Present",
    description: "Building web applications using Django, DRF, FastAPI, React, and Next.js. Experimenting with databases like MySQL & MongoDB and deploying projects on cloud platforms.",
  },
  {
    title: "Internship / Mini Projects",
    organization: "College / Online Platforms",
    period: "2023 - 2024",
    description: "Completed small-scale projects to practice full-stack development and cloud deployment. Focused on applying clean code and design patterns.",
  },
];

const education: TimelineItem[] = [
  {
    title: "BSc in Computer Science & Engineering",
    organization: "Bangladesh University of Business and Technology (BUBT)",
    period: "2023 - Present",
    description: "Currently pursuing a degree in CSE. Gaining strong foundations in programming, networking, operating systems, and cloud computing.",
  },
  {
    title: "Higher Secondary Education",
    organization: "Cambrian School and College, Dhaka",
    period: "2019 - 2021",
    description: "Focused on science subjects and started exploring programming and computer technologies.",
  },
];

const certifications = [
  "Linux Ubuntu (In Progress)",
  "Python Programming Certificate",
  "MySQL & MongoDB Fundamentals",
  "Cloud Computing Basics (AWS/GCP)",
];

const TimelineCard = ({ item, icon: Icon }: { item: TimelineItem; icon: React.ElementType }) => (
  <div className="relative pl-8 pb-8 last:pb-0">
    <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
    <div className="absolute left-0 top-0 w-2 h-2 -translate-x-1/2 rounded-full bg-primary" />
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
          <Icon size={20} className="text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-display font-semibold">{item.title}</h4>
          <p className="text-primary font-medium">{item.organization}</p>
          <p className="text-sm text-muted-foreground mb-2">{item.period}</p>
          <p className="text-muted-foreground text-sm">{item.description}</p>
        </div>
      </div>
    </div>
  </div>
);

const ResumeSection = () => {
  return (
    <section id="resume" className="py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">Resume</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            Education & <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-6" />
          <Button variant="hero" size="lg" asChild>
            <a href="/resume.pdf" download>
              <Download size={20} /> Download Resume
            </a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience / Projects */}
          <div>
            <h3 className="text-2xl font-display font-semibold mb-8 flex items-center gap-3">
              <FileText className="text-primary" />
              Projects & Learning
            </h3>
            <div>
              {experience.map((item, index) => (
                <TimelineCard key={index} item={item} icon={FileText} />
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-display font-semibold mb-8 flex items-center gap-3">
              <GraduationCap className="text-primary" />
              Education
            </h3>
            <div className="mb-12">
              {education.map((item, index) => (
                <TimelineCard key={index} item={item} icon={GraduationCap} />
              ))}
            </div>

            {/* Certifications */}
            <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-3">
              <Award className="text-primary" />
              Certifications
            </h3>
            <div className="glass-card rounded-xl p-6">
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
