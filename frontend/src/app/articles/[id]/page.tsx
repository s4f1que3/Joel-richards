export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

interface ArticleDetail {
  _id: string;
  Title: string;
  content?: string;
  thumbnailUrl?: string;
  imageItems?: { url: string }[];
  fileItems?: { url: string; originalFilename?: string }[];
}

async function getArticle(id: string): Promise<ArticleDetail | null> {
  try {
    const res = await fetch(`${API}/articles/by-id/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data && data._id ? data : null;
  } catch {
    return null;
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();

  const paragraphs = (article.content ?? "").split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-14">
        <article className="mx-auto max-w-2xl px-6 py-16">
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft size={15} /> All articles
          </Link>

          <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
            {article.Title}
          </h1>

          {article.thumbnailUrl && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-accent-soft">
              <Image
                src={article.thumbnailUrl}
                alt={article.Title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          )}

          <div className="mt-10 space-y-6 text-lg leading-relaxed text-text-primary">
            {paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-wrap">
                {p}
              </p>
            ))}
          </div>

          {article.imageItems && article.imageItems.length > 0 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {article.imageItems.map((img, i) => (
                <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-accent-soft">
                  <Image src={img.url} alt={`${article.Title} image ${i + 1}`} fill className="object-cover" sizes="336px" />
                </div>
              ))}
            </div>
          )}

          {article.fileItems && article.fileItems.length > 0 && (
            <div className="mt-12 border-t border-border-color pt-8">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Attachments</h2>
              <ul className="space-y-3">
                {article.fileItems.map((f, i) => (
                  <li key={i}>
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border-color px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
                    >
                      <Download size={15} /> {f.originalFilename ?? "Download file"}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
