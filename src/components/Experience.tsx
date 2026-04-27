import { ExternalLink } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-10">
      <div className="section-container">
        <h2 className="font-heading text-2xl font-bold mb-6 text-center uppercase">Experience</h2>

        <div className="border border-border rounded-lg p-5 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] hover:border-foreground/20 hover:scale-[1.01]">
          <h3 className="font-heading text-base font-semibold text-foreground mb-1">
            Python Programming Intern
          </h3>
          <p className="text-xs text-muted-foreground mb-3">Codtech IT Solution</p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Worked on modular Python development, focusing on clean architecture, efficient algorithms, and maintainable code practices used in real-world applications.
          </p>
          <a
            href="https://drive.google.com/file/d/1H3eYlyeMhr36OpW-6YTWmdrUmoz1lfBd/view"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            View Certificate <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
