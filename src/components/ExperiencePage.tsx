import { Link } from "@tanstack/react-router";
import type { Experience } from "@/lib/experience";

export function ExperiencePage({
  code,
  title,
  intro,
  items,
  images,
}: {
  code: string;
  title: string;
  intro: string;
  items: Experience[];
  images?: { src: string; alt: string }[];
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-10">
        <Link to="/" hash="projects" className="label-mono hover:text-primary">
          ← Back to projects
        </Link>
        <p className="label-mono mt-10 text-primary/80">{code}</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{intro}</p>
        {images && images.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {images.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-lg border border-border object-cover"
              />
            ))}
          </div>
        )}
        <ExperienceList items={items} />
      </div>
    </div>
  );
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
        <div className="mt-10 space-y-5">
          {items.map((e, i) => (
            <article key={e.title} className="rounded-lg border border-border bg-card p-6">
              <span className="font-mono text-xs text-primary/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-2 font-display text-lg font-semibold tracking-tight">{e.title}</h2>
              {e.meta && <p className="mt-1 text-xs text-muted-foreground">{e.meta}</p>}
              {e.scope && (
                <>
                  <p className="label-mono mt-5">Scope &amp; Delivery</p>
                  <p className="mt-1 text-sm text-muted-foreground">{e.scope}</p>
                </>
              )}
              {e.focus && (
                <>
                  <p className="label-mono mt-4">Technical Focus</p>
                  <p className="mt-1 text-sm text-muted-foreground">{e.focus}</p>
                </>
              )}
              {e.bullets && (
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {e.credits && (
                <>
                  <p className="label-mono mt-5">Key Production Credits</p>
                  <p className="mt-1 text-sm text-muted-foreground">{e.credits}</p>
                </>
              )}
            </article>
          ))}
        </div>
  );
}
