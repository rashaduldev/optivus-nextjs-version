import fs from "fs";
import path from "path";
import matter from "gray-matter";
import React from "react";

export type Service = {
  slug: string;
  title: string;
  image: string;
  alt?: string;
  badges?: string[];
  excerpt?: string;
};

const SERVICES_DIR = path.join(process.cwd(), "content", "services");

export async function getServices(): Promise<Service[]> {
  try {
    const filenames = await fs.promises.readdir(SERVICES_DIR);
    const services: Service[] = [];

    for (const file of filenames) {
      if (!file.endsWith(".md") && !file.endsWith(".mdx")) continue;
      const full = path.join(SERVICES_DIR, file);
      const raw = await fs.promises.readFile(full, "utf8");
      const { data } = matter(raw);
      const slug = file.replace(/\.mdx?$/, "");

      services.push({
        slug,
        title: String(data.title ?? slug),
        image: String(data.image ?? "/images/services/placeholder.jpg"),
        alt: data.alt ? String(data.alt) : String(data.title ?? ""),
        badges: Array.isArray(data.badges)
          ? data.badges.map(String)
          : data.badges
          ? [String(data.badges)]
          : [],
        excerpt: data.excerpt
          ? String(data.excerpt)
          : data.description
          ? String(data.description)
          : "",
      });
    }

    return services;
  } catch (err) {
    console.error("getServices error:", err);
    return [];
  }
}

export default function ServicesSection({ services }: { services?: Service[] }) {
  if (!services || services.length === 0) {
    return (
      <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        <div className="container text-center">
          <p>No services found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
      <div className="container">
        <header className="mb-10 text-center">
          <h2 className="text-3xl font-bold">Our Products & Services</h2>
          <p className="text-gray-600">
            Join hundreds of companies boosting efficiency while cutting costs.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s) => (
            <article
              key={s.slug}
              className="card group relative rounded-3xl w-full max-w-[628px] h-[400px] overflow-hidden shadow-lg"
            >
              <figure className="w-full h-full relative">
                <img
                  src={s.image}
                  alt={s.alt ?? s.title}
                  className="w-full h-full object-cover"
                />

                <figcaption className="p-6 absolute bottom-0 bg-black/60 text-white w-full">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {(s.badges ?? []).map((b, idx) => (
                      <span
                        key={idx}
                        className="py-1 px-3 bg-white text-black rounded-full text-sm"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-xl font-semibold">{s.title}</h4>
                  <p className="text-sm opacity-90">{s.excerpt}</p>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
