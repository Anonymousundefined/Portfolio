import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Ticket Engine",
    description: "Real-time seat-booking engine with PostgreSQL row-level locking, 5-min seat holds, SignalR live updates, and Razorpay checkout—verified for zero double-bookings under 100-VU k6 load.",
    image: "/projects/Project1.png",
    tags: ["React", "TailwindCSS", ".NET", "C#", "PostgreSQL", "SignalR", "Razorpay", "Docker", "k6"],
    demoUrl: "https://ticket-engine-woad.vercel.app",
    githubUrl: "https://github.com/Anonymousundefined/TicketEngine",
  },
  {
    id: 2,
    title: "Synthesis Homeo Academy",
    description: "Full-stack CBT platform built with .NET, PostgreSQL, Redis, Razorpay, and React. Admins manage packages, teachers build timed tests, and students get instant grading, solutions, and results.",
    image: "/projects/Project2.png",
    tags: ["C#", ".NET", "PostgreSQL", "EF Core", "Redis", "Razorpay", "React", "Vite"],
    demoUrl: "https://synthesis-homeo-academy.vercel.app/",
    githubUrl: "https://github.com/Anonymousundefined/synthesis-homeo-academy",
  },
  // {
  //   id: 3,
  //   title: "E-commerce Platform",
  //   description:
  //     "Full-featured e-commerce platform with user authentication and payment processing.",
  //   image: "/projects/project3.png",
  //   tags: ["React", "Node.js", "Stripe"],
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="section-title mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="body-copy text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  Project {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 text-left sm:p-6">
                <h3 className="mb-3 text-lg font-semibold leading-snug tracking-tight">
                  {project.title}
                </h3>
                <p className="body-copy mb-5 text-muted-foreground">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      project.demoUrl === project.githubUrl
                        ? `Open ${project.title} project`
                        : `Open ${project.title} live preview`
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {project.demoUrl === project.githubUrl
                      ? "Open project"
                      : "Live preview"}{" "}
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code`}
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-xs font-medium transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Source code <Github size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button inline-flex w-fit items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/Anonymousundefined"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
