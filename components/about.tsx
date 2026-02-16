const interests = [
  { label: "Coffee", icon: "\u2615" },
  { label: "Photography", icon: "\uD83D\uDCF8" },
  { label: "Travel", icon: "\u2708\uFE0F" },
  { label: "Coding", icon: "\uD83D\uDCBB" },
]

export function About() {
  return (
    <section id="about" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-card-foreground text-center sm:text-4xl">
          About Me
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary" />

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          {/* Bio */}
          <div className="space-y-5">
            <p className="leading-relaxed text-muted-foreground">
              I&apos;m a web developer and designer based in San Francisco with
              over 5 years of experience crafting digital experiences. I
              specialize in building modern, responsive websites using the latest
              technologies like React, Next.js, and Tailwind CSS.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              My journey started with a curiosity for how the web works and
              quickly turned into a passion for creating intuitive, visually
              stunning interfaces. I believe great design is invisible — it
              simply works.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              When I&apos;m not coding, you&apos;ll find me exploring new coffee
              shops, capturing street photography, or planning my next travel
              adventure. I&apos;m always open to new projects and
              collaborations.
            </p>
          </div>

          {/* Interests */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-card-foreground">
              Things I Enjoy
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {interests.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-shadow hover:shadow-md"
                >
                  <span className="text-2xl" role="img" aria-label={item.label}>
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium text-card-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
