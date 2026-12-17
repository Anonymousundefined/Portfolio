import { ArrowDown, ArrowRight, Github, Linkedin } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in"> Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              Anmol
            </span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
              {" "}
              Mishra
            </span>
          </h1>

          <p className="body-copy text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            Building innovative software that blends Backend Engineering, Cloud Computing, and Artificial Intelligence to solve real-world problems.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 opacity-0 animate-fade-in-delay-4">
            <a
              href="#projects"
              className="cosmic-button inline-flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Anonymousundefined"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button inline-flex items-center justify-center gap-2"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anmolmishraa/"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button inline-flex items-center justify-center gap-2"
            >
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-xs text-muted-foreground mb-2"> Scroll </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};
