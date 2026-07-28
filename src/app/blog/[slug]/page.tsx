import { getPostData, getAllPosts } from "@/lib/markdown";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = getAllPosts("blog");
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let postData;
  
  try {
    postData = await getPostData("blog", slug);
  } catch (e) {
    notFound();
  }

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-8 font-medium">
          <ArrowLeft size={16} /> Back to blog
        </Link>
        
        <div className="mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-foreground mb-6 leading-tight">
            {postData.title}
          </h1>
          
          <div className="flex items-center justify-center gap-4 text-sm text-foreground/70">
            <span className="font-medium text-foreground">{postData.author || "ACM Team"}</span>
            <span>&bull;</span>
            <span>{postData.date ? format(new Date(postData.date), "MMMM d, yyyy") : ""}</span>
          </div>
        </div>

        {postData.image && (
          <div className="w-full h-[300px] sm:h-[450px] rounded-3xl overflow-hidden mb-12 shadow-md">
            <img src={postData.image} alt={postData.title} className="w-full h-full object-cover" />
          </div>
        )}

        <article 
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: postData.contentHtml || "" }}
        />
        
      </div>
    </div>
  );
}
