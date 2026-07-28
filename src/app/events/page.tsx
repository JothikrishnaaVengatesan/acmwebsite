import Link from "next/link";
import { getAllPosts } from "@/lib/markdown";
import { format } from "date-fns";
import { Calendar, MapPin, Clock, ArrowRight, Star, Users, BookOpen, Lightbulb, Code } from "lucide-react";

const agenda = [
  { time: "01:30 PM", event: "Tamil Thai Vazhthu", speaker: "" },
  { time: "01:32 PM", event: "Welcome Address", speaker: "Ms. Lakshmi Priya" },
  { time: "01:40 PM", event: "Chief Guest Introduction", speaker: "" },
  { time: "01:45 PM", event: "Felicitation of Chief Guest", speaker: "" },
  { time: "01:55 PM", event: "Inauguration of SEC – ACM Website", speaker: "" },
  { time: "02:05 PM", event: "Chief Guest Address", speaker: "Mr. Ravishankar Kannan" },
  { time: "02:25 PM", event: "Introduction of SEC – ACM SC Members Committee", speaker: "" },
  { time: "02:40 PM", event: "About ACM Member Benefits", speaker: "Mr. Jothikrishnaa V" },
  { time: "02:50 PM", event: "Vote of Thanks", speaker: "Dr. K Suresh Kumar" },
  { time: "02:55 PM", event: "National Anthem", speaker: "" },
];

const pillars = [
  { icon: Users, label: "Connect", desc: "Build connections with like-minded peers" },
  { icon: BookOpen, label: "Learn", desc: "Enhance knowledge through expert talks" },
  { icon: Code, label: "Grow", desc: "Sharpen your skills and advance your career" },
  { icon: Lightbulb, label: "Innovate", desc: "Inspire innovation and create the future" },
];

export default function EventsPage() {
  const events = getAllPosts("events");

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Events
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">
            Our Events
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover our events — from the chapter inauguration to workshops,
            hackathons, and networking sessions.
          </p>
        </div>

        {/* Featured Inauguration Event */}
        {events.length > 0 && (
          <div className="mb-16">
            {events.map((event) => (
              <div
                key={event.slug}
                className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-primary/15 rounded-3xl overflow-hidden shadow-lg"
              >
                {/* Featured badge */}
                <div className="absolute top-6 right-6 z-10">
                  <span className="inline-flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    <Star size={12} fill="currentColor" /> Featured Event
                  </span>
                </div>

                <div className="p-8 sm:p-12">
                  {/* Tags */}
                  {event.tags && event.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {event.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Title */}
                  <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-3 leading-tight">
                    {event.title}
                  </h2>
                  <p className="text-foreground/60 text-lg mb-8 max-w-2xl italic">
                    A New Chapter. Infinite Possibilities.
                  </p>

                  {/* Event Details Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                    <div className="flex items-center gap-3 bg-background/80 backdrop-blur-sm p-4 rounded-2xl border border-border shadow-sm">
                      <div className="bg-primary/10 p-2.5 rounded-xl text-primary">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-foreground/50 font-medium uppercase tracking-wider">
                          Date
                        </p>
                        <p className="font-bold text-foreground">
                          {event.date
                            ? format(new Date(event.date), "EEEE, d MMMM yyyy")
                            : "TBA"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-background/80 backdrop-blur-sm p-4 rounded-2xl border border-border shadow-sm">
                      <div className="bg-primary/10 p-2.5 rounded-xl text-primary">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-foreground/50 font-medium uppercase tracking-wider">
                          Time
                        </p>
                        <p className="font-bold text-foreground">01:30 PM onwards</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-background/80 backdrop-blur-sm p-4 rounded-2xl border border-border shadow-sm">
                      <div className="bg-primary/10 p-2.5 rounded-xl text-primary">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-foreground/50 font-medium uppercase tracking-wider">
                          Venue
                        </p>
                        <p className="font-bold text-foreground">
                          {event.location || "TBA"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Chief Guest */}
                  <div className="bg-background/60 backdrop-blur-sm rounded-2xl border border-border p-6 mb-10">
                    <div className="flex items-center gap-2 mb-4">
                      <Star size={16} className="text-primary" fill="currentColor" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary">
                        Chief Guest
                      </h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-xl border-2 border-primary/20">
                        RK
                      </div>
                      <div>
                        <h4 className="text-xl font-display font-bold text-foreground">
                          Mr. Ravishankar Kannan
                        </h4>
                        <p className="text-foreground/60">
                          Head – Talent Acquisition, e-con Systems
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Agenda Timeline */}
                  <div className="mb-10">
                    <h3 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                      <div className="w-1 h-6 bg-primary rounded-full" />
                      Event Agenda
                    </h3>
                    <div className="space-y-0">
                      {agenda.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-4 group"
                        >
                          {/* Timeline line */}
                          <div className="flex flex-col items-center">
                            <div className="w-3 h-3 rounded-full bg-primary/20 group-hover:bg-primary border-2 border-primary/30 group-hover:border-primary transition-colors mt-1.5" />
                            {i < agenda.length - 1 && (
                              <div className="w-px h-full min-h-[2.5rem] bg-border" />
                            )}
                          </div>
                          {/* Content */}
                          <div className="pb-5 flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                              <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md w-fit">
                                {item.time}
                              </span>
                              <span className="font-semibold text-foreground text-sm">
                                {item.event}
                              </span>
                              {item.speaker && (
                                <span className="text-foreground/50 text-sm italic">
                                  — {item.speaker}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pillars */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    {pillars.map((p) => (
                      <div
                        key={p.label}
                        className="bg-background/80 backdrop-blur-sm rounded-2xl border border-border p-4 text-center hover:shadow-md transition-shadow"
                      >
                        <div className="w-10 h-10 mx-auto bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
                          <p.icon size={20} />
                        </div>
                        <h4 className="font-display font-bold text-foreground text-sm mb-1">
                          {p.label}
                        </h4>
                        <p className="text-foreground/50 text-xs">{p.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <Link
                      href={`/events/${event.slug}`}
                      className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg active:scale-95"
                    >
                      View Full Details <ArrowRight size={16} />
                    </Link>
                    <Link
                      href="/join"
                      className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground border border-border px-8 py-3 rounded-full font-bold hover:bg-secondary/80 transition-all active:scale-95"
                    >
                      Join SEC ACM
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {events.length === 0 && (
          <div className="text-center py-20 bg-secondary/30 rounded-3xl border border-border border-dashed">
            <h3 className="text-xl font-medium text-foreground mb-2">
              No events found
            </h3>
            <p className="text-foreground/60">
              Check back later for new events!
            </p>
          </div>
        )}

        {/* Bottom tagline */}
        <div className="text-center mt-12">
          <p className="text-foreground/40 text-sm italic font-medium">
            Let&apos;s Code. Let&apos;s Connect. Let&apos;s Create the Future.
          </p>
        </div>
      </div>
    </div>
  );
}
