const Footer = () => {
  return (
    <footer id="contact" className="py-10 border-t border-border">
      <div className="section-container text-center">
        <h2 className="font-heading text-2xl font-bold mb-4 uppercase">Contact</h2>
        <p className="text-muted-foreground text-sm mb-6">
          Open to internships, research collaborations, and AI-driven product development opportunities.
        </p>

        <div className="flex items-center justify-center gap-6 text-sm mb-8">
          <a href="https://github.com/DivagarJagan" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/divagar-j-m" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            LinkedIn
          </a>
          <a href="mailto:divagarjagan44@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors">
            Email
          </a>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Divagar J M
        </p>
      </div>
    </footer>
  );
};

export default Footer;
