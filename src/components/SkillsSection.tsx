import React from "react";

interface Skill {
  name: string;
  category: string;
}

const skills: Skill[] = [
  { name: "React / Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Django / DRF", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS / GCP", category: "DevOps" },
  { name: "Git / GitHub", category: "DevOps" },
];

const tools = [
  "VS Code", "Figma", "Postman", "Jira", "Notion", "Slack",
  "GitHub Actions", "Vercel", "Netlify", "Firebase", "Supabase", "Redis"
];

const SkillsSection = () => {
  const categories = ["Frontend", "Backend", "Database", "DevOps"];

  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">My Skills</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            Technologies I <span className="gradient-text">Work With</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        {/* Skills by Category */}
        <div className="grid lg:grid-cols-4 gap-8 mb-16">
          {categories.map((category) => (
            <div key={category} className="glass-card rounded-xl p-6">
              <h3 className="text-xl font-display font-semibold mb-4 gradient-text">
                {category}
              </h3>
              <ul className="list-disc list-inside space-y-2">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li key={skill.name} className="font-medium">
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tools & Technologies */}
        <div className="text-center">
          <h3 className="text-2xl font-display font-semibold mb-8">
            Tools & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 glass-card rounded-full text-sm font-medium hover:scale-105 transition-transform cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
