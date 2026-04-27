import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "SmartVahan",
    github: "https://github.com/DivagarJagan/smartvahhan",
    description:
      "A predictive maintenance AI system trained on vehicle usage data and driving-condition patterns specific to Indian road environments.",
    tech: ["AI", "Machine Learning", "Python"],
  },
  {
    title: "FLOW",
    github: "https://github.com/DivagarJagan/FLOW",
    description:
      "A smart public transport platform providing real-time bus tracking, arrival prediction, and crowd analytics.",
    tech: ["Real-time Systems", "AI", "Data Analytics"],
  },
  {
    title: "InboxAI",
    github: "https://github.com/DivagarJagan/hackathon-cohort",
    description:
      "An AI-powered memory assistant that extracts insights from emails, notes, and documents using multi-agent workflows.",
    tech: ["Multi-Agent AI", "NLP", "Automation"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-10">
      <div className="section-container">
        <h2 className="font-heading text-2xl font-bold mb-6 text-center uppercase">Projects</h2>
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.title}
              className="border border-border rounded-lg p-5 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] hover:border-foreground/20 hover:scale-[1.01]"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="font-heading text-base font-semibold text-foreground">{project.title}</h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub <ExternalLink size={12} />
                </a>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 text-[11px] rounded-full border border-border text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
