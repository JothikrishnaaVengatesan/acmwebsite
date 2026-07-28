import { getPostData, getAllPosts } from "@/lib/markdown";
import { format } from "date-fns";
import { Calendar, MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const events = getAllPosts("events");
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export default async function EventDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let eventData;
  
  try {
    eventData = await getPostData("events", slug);
  } catch (e) {
    notFound();
  }

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/events" className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-8 font-medium">
          <ArrowLeft size={16} /> Back to all events
        </Link>
        
        {eventData.image && (
          <div className="w-full h-[300px] sm:h-[400px] rounded-3xl overflow-hidden mb-8 shadow-md">
            <img src={eventData.image} alt={eventData.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="mb-10">
          {eventData.tags && eventData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {eventData.tags.map((tag: string) => (
                <span key={tag} className="text-xs uppercase tracking-wider font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-foreground mb-6 leading-tight">
            {eventData.title}
          </h1>
          
          <div className="flex flex-wrap gap-6 p-6 bg-secondary/50 rounded-2xl border border-border">
            <div className="flex items-center gap-3">
              <div className="bg-background p-2.5 rounded-xl shadow-sm border border-border text-primary">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs text-foreground/60 font-medium uppercase tracking-wider mb-0.5">Date & Time</p>
                <p className="font-semibold text-foreground">
                  {eventData.date ? format(new Date(eventData.date), "MMMM d, yyyy 'at' h:mm a") : "TBA"}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="bg-background p-2.5 rounded-xl shadow-sm border border-border text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-foreground/60 font-medium uppercase tracking-wider mb-0.5">Location</p>
                <p className="font-semibold text-foreground">
                  {eventData.location || "TBA"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <article 
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: eventData.contentHtml || "" }}
        />
        
        <div className="mt-16 pt-8 border-t border-border flex justify-center">
          <Link href="/join" className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium shadow-md hover:shadow-lg transition-all hover:bg-primary/90 active:scale-95">
            RSVP for this Event
          </Link>
        </div>
      </div>
    </div>
  );
}
