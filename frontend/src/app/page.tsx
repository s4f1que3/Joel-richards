export const dynamic = "force-dynamic";

import Image from "next/image";
import { Mail, Phone, Instagram, Linkedin, ArrowRight, Download, Briefcase } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard, { type Article } from "@/components/ArticleCard";
import { Highlights, Experience, Education, Skills } from "@/components/ProfileSections";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

async function getData() {
  const [articlesRes, bioRes, contactRes, resumeRes] = await Promise.allSettled([
    fetch(`${API}/articles`, { cache: "no-store" }),
    fetch(`${API}/bio`, { cache: "no-store" }),
    fetch(`${API}/contact`, { cache: "no-store" }),
    fetch(`${API}/resume`, { cache: "no-store" }),
  ]);

  const articles = articlesRes.status === "fulfilled" && articlesRes.value.ok
    ? await articlesRes.value.json().catch(() => [])
    : [];
  const bio = bioRes.status === "fulfilled" && bioRes.value.ok
    ? await bioRes.value.json().catch(() => null)
    : null;
  const contact = contactRes.status === "fulfilled" && contactRes.value.ok
    ? await contactRes.value.json().catch(() => null)
    : null;
  const resumeData = resumeRes.status === "fulfilled" && resumeRes.value.ok
    ? await resumeRes.value.json().catch(() => null)
    : null;
  const resumeUrl: string | null = resumeData?.file?.asset?.url ?? null;

  return { articles: Array.isArray(articles) ? articles : [], bio, contact, resumeUrl };
}

export default async function HomePage() {
  const { articles, bio, contact, resumeUrl } = await getData();

  const bioContent: string | undefined = bio?.[0]?.content || bio?.content;
  const email: string | undefined = contact?.[0]?.email || contact?.email;
  const phone: string | undefined = contact?.[0]?.phone || contact?.phone;
  const instagram: string | undefined = contact?.[0]?.instagram || contact?.instagram;
  const linkedin: string | undefined = contact?.[0]?.linkedin || contact?.linkedin;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-14">
        {/* Hero */}
        <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-white">
          {/* Layered background: soft colour blobs plus a faint dot grid */}
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -right-24 top-10 h-[24rem] w-[24rem] rounded-full bg-accent/30 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-soft blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage: "radial-gradient(#94A3B8 0.6px, transparent 0.6px)",
                backgroundSize: "22px 22px",
                maskImage: "linear-gradient(to bottom, black, transparent 85%)",
              }}
            />
          </div>

          <div className="relative mx-auto grid w-full max-w-5xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:py-24">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-medium text-primary shadow-sm backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                International trade policy · Diplomacy · Lecturing
              </span>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-text-secondary">
                Hello, I&apos;m
              </p>
              <h1 className="mb-6 text-5xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl">
                Joel{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Richards
                </span>
              </h1>
              {bioContent && (
                <p className="mb-10 line-clamp-3 max-w-md text-lg leading-relaxed text-text-secondary">
                  {bioContent}
                </p>
              )}
              <div className="flex flex-wrap gap-3">
                <a
                  href="#articles"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
                >
                  Read my articles <ArrowRight size={15} />
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-border-color bg-white px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  Get in touch
                </a>
              </div>
              <blockquote className="mt-10 border-l-4 border-accent pl-5">
                <p className="text-base italic leading-relaxed text-text-secondary">
                  &ldquo;A major motivating factor in my work is a desire to assist developing and least developed
                  countries to benefit more fully from their integration into the global economy.&rdquo;
                </p>
              </blockquote>
              <div className="mt-10 flex items-center gap-4 border-t border-border-color pt-8">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-sm">
                  <Briefcase size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Currently</p>
                  <p className="text-sm font-medium text-text-primary">Director, External Trade · CARICOM</p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm md:max-w-none">
              {/* Solid decorative shapes, no blur */}
              <div className="absolute -right-8 -top-8 -z-10 h-44 w-44 rounded-full border-2 border-dashed border-primary/30" />
              <div className="absolute -bottom-6 -left-6 -z-10 h-20 w-20 rounded-2xl bg-accent/40" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-accent-soft shadow-xl ring-4 ring-white ring-offset-0 outline outline-1 -outline-offset-[5px] outline-primary/30">
                <Image
                  src="/portrait.JPG"
                  alt="Portrait of Joel Richards"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <Highlights />

        {/* Articles */}
        <section id="articles" className="border-t border-border-color bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Writing</p>
            <h2 className="mb-12 text-3xl font-bold text-text-primary">Articles</h2>

            {articles.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((article: Article) => (
                  <ArticleCard key={article._id} article={article} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">No articles yet.</p>
            )}
          </div>
        </section>

        {/* About */}
        {bioContent && (
          <section id="about" className="mx-auto max-w-5xl px-6 py-24">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">About</p>
            <h2 className="mb-8 text-3xl font-bold text-text-primary">The story so far</h2>
            <p className="max-w-2xl whitespace-pre-wrap text-base leading-relaxed text-text-secondary">
              {bioContent}
            </p>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-border-color px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
              >
                <Download size={15} />
                Download CV
              </a>
            )}
          </section>
        )}

        <Experience />
        <Education />
        <Skills />

        {/* Contact */}
        <section id="contact" className="border-t border-border-color bg-gradient-to-br from-accent-soft to-white">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Get in touch</p>
            <h2 className="mb-12 text-3xl font-bold text-text-primary">Contact</h2>
            {contact ? (
              <div className="flex flex-wrap gap-4">
                {[
                  email && { href: `mailto:${email}`, icon: Mail, label: "Email", value: email },
                  phone && { href: `tel:${phone}`, icon: Phone, label: "Phone", value: phone },
                  instagram && { href: instagram, icon: Instagram, label: "Instagram", value: "View profile", external: true },
                  linkedin && { href: linkedin, icon: Linkedin, label: "LinkedIn", value: "View profile", external: true },
                ]
                  .filter(Boolean)
                  .map((item) => {
                    if (!item) return null;
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-3 rounded-2xl bg-white px-6 py-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
                      >
                        <span className="rounded-xl bg-accent-soft p-2.5 text-primary">
                          <Icon size={18} />
                        </span>
                        <div>
                          <p className="mb-0.5 text-xs text-text-secondary">{item.label}</p>
                          <p className="text-sm font-medium text-text-primary transition-colors group-hover:text-primary">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    );
                  })}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">Contact information not available.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
