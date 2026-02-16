const skillGroups = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Design Tools",
    skills: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    category: "Other",
    skills: ["WordPress", "Git", "Node.js", "TypeScript"],
  },
]

const pillColors: Record<string, string> = {
  Frontend:
    "bg-primary/10 text-primary border-primary/20",
  "Design Tools":
    "bg-accent/10 text-foreground border-accent/20",
  Other:
    "bg-secondary text-secondary-foreground border-border",
}

export function Skills() {
  return (
    <section id="skills" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-card-foreground text-center sm:text-4xl">
          {"Skills & Technologies"}
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          The tools and technologies I use to bring ideas to life.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`inline-block rounded-full border px-4 py-1.5 text-sm font-medium transition-shadow hover:shadow-md ${pillColors[group.category]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
