import Image from "next/image";
import Link from "next/link";

export interface Article {
  _id: string;
  Title: string;
  content?: string;
  thumbnailUrl?: string;
}

export default function ArticleCard({ article }: { article: Article }) {
  const excerpt =
    article.content && article.content.length > 140
      ? article.content.substring(0, 140) + "…"
      : article.content;

  return (
    <Link
      href={`/articles/${article._id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      {article.thumbnailUrl && (
        <div className="relative aspect-[16/10] w-full bg-accent-soft">
          <Image
            src={article.thumbnailUrl}
            alt={article.Title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 380px"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-base font-semibold leading-snug text-text-primary transition-colors group-hover:text-primary">
          {article.Title}
        </h3>
        {excerpt && (
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-text-secondary">{excerpt}</p>
        )}
        <span className="mt-4 text-sm font-medium text-primary">Read article →</span>
      </div>
    </Link>
  );
}
