import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "~/lib/cn";
import type { BlogPostMeta } from "~/types/data";

interface BlogCardProps {
  post: BlogPostMeta;
  className?: string;
  featured?: boolean;
}

export function BlogCard({ post, className, featured = false }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`} className={cn("journal-card", featured && "journal-featured", className)}>
      {post.coverImage && <div className="journal-card-image"><Image src={post.coverImage} alt="" fill sizes="(max-width: 760px) 90vw, 43vw" /></div>}
      <div>
        <p className="eyebrow"><time dateTime={post.date}>{formattedDate}</time> · {post.readTime}</p>
        <h2>{post.title}</h2>
        <p className="journal-description">{post.description}</p>
        <ul className="tech-line">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
      <ArrowUpRight size={22} aria-hidden="true" />
    </Link>
  );
}
