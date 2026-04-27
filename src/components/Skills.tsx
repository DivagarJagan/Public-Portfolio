const softSkills = ["Leadership", "Logical Thinking", "Content Writing", "Problem Solving"];
const technicalSkills = ["Python", "MySQL", "C/C++", "Java", "Data Visualization", "HTML/CSS", "Flask", "React.js"];

const skillPillClass =
  "px-3 py-1 text-xs rounded-full border border-border text-muted-foreground transition-all duration-300 cursor-default hover:text-foreground hover:border-foreground/30 hover:shadow-[0_0_12px_hsl(var(--primary)/0.15)] hover:scale-105";

const Skills = () => {
  return (
    <section id="skills" className="py-10">
      <div className="section-container text-center">
        <h2 className="font-heading text-2xl font-bold mb-6 uppercase">Skills</h2>

        <div className="mb-6">
          <h3 className="font-heading text-sm font-semibold mb-3 text-foreground">Core Strengths</h3>
          <p className="text-muted-foreground text-xs max-w-xl mx-auto mb-3">
            Strong technical ability is amplified by structured thinking, leadership, and communication—enabling efficient collaboration and real-world execution.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {softSkills.map((s) => (
              <span key={s} className={skillPillClass}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold mb-3 text-foreground">Technical</h3>
          <p className="text-muted-foreground text-xs max-w-xl mx-auto mb-3">
            Each technology is selected with intent—focusing on scalability, performance, and real-world system design rather than isolated experimentation.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {technicalSkills.map((s) => (
              <span key={s} className={skillPillClass}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
