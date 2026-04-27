import { ExternalLink } from "lucide-react";

const certs = [
  {
    title: "IBM Data Science",
    description: "Covers data analysis, visualization, machine learning fundamentals, and real-world data handling using Python.",
    href: "https://drive.google.com/file/d/11EH7EBAou9Kgf_DTTF76maLcP3tT9K8y/view",
  },
  {
    title: "Advanced Machine Learning Operations",
    description: "Focuses on deploying, monitoring, and scaling machine learning models in production environments using MLOps practices.",
    href: "https://drive.google.com/file/d/1_Q4AcR4rYLZVPkdsfGuZ_X4RCp5bKY0d/view",
  },
  {
    title: "Analytics Vidhya — ML Specialist",
    description: "Hands-on machine learning training including model building, evaluation, and applied AI problem-solving.",
    href: "https://drive.google.com/drive/u/0/folders/1ghMHxfh4UPrVFPemIiYHngPdyswoNLoa",
  },
];

const Certifications = () => {
  return (
    <section className="py-10">
      <div className="section-container">
        <h2 className="font-heading text-2xl font-bold mb-6 text-center">Certifications</h2>
        <div className="space-y-4">
          {certs.map((cert) => (
            <div key={cert.title} className="border border-border rounded-lg p-5 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] hover:border-foreground/20 hover:scale-[1.01]">
              <h3 className="font-heading text-sm font-semibold text-foreground mb-1">{cert.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">{cert.description}</p>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                View Certificate <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
