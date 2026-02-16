import Image from "next/image"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "E-commerce Store",
    description:
      "A full-featured online store with product filtering, cart management, and secure checkout built with Next.js and Stripe.",
    image: "/images/project-ecommerce.jpg",
  },
  {
    title: "Restaurant Website",
    description:
      "An elegant restaurant website with online reservations, menu showcase, and interactive location map.",
    image: "/images/project-restaurant.jpg",
  },
  {
    title: "Portfolio Blog",
    description:
      "A minimalist portfolio and blog platform with markdown support, dark mode, and blazing-fast performance.",
    image: "/images/project-blog.jpg",
  },
]

export function Projects() {
  return (
    <section id="projects" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground text-center sm:text-4xl">
          My Projects
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          A selection of recent work I&apos;m proud of. Each project was an
          opportunity to solve real problems with thoughtful design and clean
          code.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-semibold text-card-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  View Project
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
