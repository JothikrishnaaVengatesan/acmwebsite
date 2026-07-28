import Link from "next/link";
import { getAllPosts } from "@/lib/markdown";
import { format } from "date-fns";
import { ArrowRight, FileText } from "lucide-react";

export default function BlogPage() {
  const posts = getAllPosts("blog");

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">Blog</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Thoughts, tutorials, and announcements from our members.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
              <div className="bg-background border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="h-48 relative overflow-hidden bg-secondary">
                  {post.image ? (
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                      <FileText className="w-12 h-12 text-primary/40" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">
                      {post.author || "ACM Team"}
                    </span>
                    <span className="text-xs text-foreground/60">
                      {post.date ? format(new Date(post.date), "MMM d, yyyy") : ""}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-foreground/70 text-sm mb-4 line-clamp-3">{post.description}</p>
                  
                  <div className="mt-auto pt-4 border-t border-border flex justify-end items-center text-sm">
                    <span className="text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read more <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-20 bg-secondary/30 rounded-3xl border border-border border-dashed">
            <h3 className="text-xl font-medium text-foreground mb-2">No posts found</h3>
            <p className="text-foreground/60">Check back later for new articles!</p>
          </div>
        )}
      </div>
    </div>
  );
}
