import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllPosts } from "~/lib/blog";
import { BlogCard } from "~/components/ui/BlogCard";

export const metadata: Metadata = {
  title: "Blog | Siddharth Prajapati",
  description:
    "Articles on React, TypeScript, web development, architecture, and modern frontend tooling by Siddharth Prajapati.",
  alternates: { canonical: "https://www.siddharthprajapati.com/blog" },
  openGraph: {
    title: "Blog | Siddharth Prajapati",
    description:
      "Articles on React, TypeScript, web development, architecture, and modern frontend tooling.",
    url: "https://www.siddharthprajapati.com/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="universe-shell journal-index">
      <Link href="/" className="text-link"><ArrowLeft size={16} /> Back to Home</Link>
      <header className="section-intro">
        <p className="eyebrow">Writing</p>
        <h1>Blog<span>.</span></h1>
        <p>Thoughts on code, architecture, and design</p>
      </header>
      {posts.length === 0 ? (
        <p>Coming soon...</p>
      ) : (
        <div className="journal-posts">
          {posts.map((post, index) => <BlogCard key={post.slug} post={post} featured={index === 0} />)}
        </div>
      )}
    </div>
  );
}
