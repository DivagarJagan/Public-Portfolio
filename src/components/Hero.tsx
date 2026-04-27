import { Download } from "lucide-react";

const Hero = () => {
  return (
    <section className="pt-28 pb-10">
      <div className="section-container text-center">
        <img
          src="/profile.jpg"
          alt="Divagar J M"
          className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border border-border"
        />

        <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-2 uppercase">
          Divagar J M
        </h1>

        <p className="text-muted-foreground text-base mb-8">
          AI Engineer & Data Science Student
        </p>

        <a
          href="https://i.ibb.co/Mk3BVXYQ/My-Resume.png"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          <Download size={14} />
          My Resume
        </a>
      </div>
    </section>
  );
};

export default Hero;
