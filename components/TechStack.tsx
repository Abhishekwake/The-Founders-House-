import Reveal from "./Reveal";

interface TechItem {
  name: string;
  slug: string;
  hoverColor: string;
}

const technologies: TechItem[] = [
  { name: "React.js", slug: "react", hoverColor: "#0ea5e9" },
  { name: "Next.js", slug: "nextdotjs", hoverColor: "var(--ink)" },
  { name: "TypeScript", slug: "typescript", hoverColor: "#3178c6" },
  { name: "Node.js", slug: "nodedotjs", hoverColor: "#3d8b40" },
  { name: "Express.js", slug: "express", hoverColor: "var(--ink)" },
  { name: "Python", slug: "python", hoverColor: "#3776ab" },
  { name: "Flutter", slug: "flutter", hoverColor: "#0284c7" },
  { name: "Tailwind CSS", slug: "tailwindcss", hoverColor: "#06b6d4" },
  { name: "Supabase", slug: "supabase", hoverColor: "#16a34a" },
  { name: "Firebase", slug: "firebase", hoverColor: "#dd2c00" },
  { name: "MongoDB", slug: "mongodb", hoverColor: "#16a34a" },
  { name: "PostgreSQL", slug: "postgresql", hoverColor: "#4169e1" },
  { name: "MySQL", slug: "mysql", hoverColor: "#4479a1" },
  { name: "Docker", slug: "docker", hoverColor: "#2563eb" },
  { name: "Git", slug: "git", hoverColor: "#f03c2e" },
  { name: "Vercel", slug: "vercel", hoverColor: "var(--ink)" },
];

export default function TechStack() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow stack-eyebrow">Tech Stack</span>
          <h2 className="section-h2">Technologies we use.</h2>
          <p className="section-lead">
            Modern, proven tools that keep your websites, mobile apps, and business software fast and reliable.
          </p>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="stack-grid" role="list" aria-label="Technologies we use">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                role="listitem"
                className="stack-tile"
                style={{ "--brand-color": tech.hoverColor } as React.CSSProperties}
              >
                <span
                  className="stack-icon"
                  style={
                    {
                      WebkitMaskImage: `url(/tech/${tech.slug}.svg)`,
                      maskImage: `url(/tech/${tech.slug}.svg)`,
                    } as React.CSSProperties
                  }
                  aria-hidden="true"
                />
                <span className="stack-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
