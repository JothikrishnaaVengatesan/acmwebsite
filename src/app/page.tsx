import Link from "next/link";
import { ArrowRight, Calendar, Users, Code } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Full-width gradient banner that fades to bottom */}
        <div
          className="relative w-full pt-12 pb-24 sm:pt-16 sm:pb-32"
          style={{
            background: "linear-gradient(180deg, #1e40af 0%, #2563eb 35%, #3b82f6 60%, #93c5fd 80%, #fefefe 100%)",
          }}
        >
          {/* Three logos centered */}
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <img
              src="/saveetha.png"
              alt="Saveetha Engineering College Logo"
              className="h-16 sm:h-20 lg:h-24 w-auto object-contain drop-shadow-lg"
            />
              <img
                src="/ai-first-campus.png"
                alt="SEC Logo"
                className="h-14 sm:h-18 lg:h-22 w-auto object-contain drop-shadow-lg"
                style={{ width: "12%", height: "12%", objectFit: "contain", paddingBottom: "20px" }}
              />
            <img
              src="/25-years-logo.png"
              alt="SEC Logo"
              className="h-14 sm:h-18 lg:h-22 w-auto object-contain drop-shadow-lg"
              style={{ width: "8%", height: "8%", objectFit: "contain" }}
            />
            <img
              src="/acm-logo.svg"
              alt="ACM Logo"
              className="h-14 sm:h-18 lg:h-22 w-auto object-contain drop-shadow-lg"
            />
          </div>

          {/* Subtle decorative dots / particles */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[10%] left-[8%] w-2 h-2 bg-white/20 rounded-full" />
            <div className="absolute top-[20%] right-[12%] w-3 h-3 bg-white/15 rounded-full" />
            <div className="absolute top-[35%] left-[25%] w-1.5 h-1.5 bg-white/20 rounded-full" />
            <div className="absolute top-[15%] right-[30%] w-2 h-2 bg-white/10 rounded-full" />
            <div className="absolute top-[40%] right-[20%] w-1 h-1 bg-white/25 rounded-full" />
            <div className="absolute top-[25%] left-[45%] w-2.5 h-2.5 bg-white/10 rounded-full" />
          </div>
        </div>

        {/* Hero text content overlapping the banner bottom */}
        <div className="relative -mt-16 sm:-mt-20 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-extrabold tracking-tight text-foreground mb-8">
              Innovate, Build, and <span className="text-primary">Connect</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto">
              Welcome to the official Saveetha Engineering College ACM Student Chapter. We are a community of passionate developers, designers, and innovators dedicated to advancing computing.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/join"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
              >
                Become a Member <ArrowRight size={20} />
              </Link>
              <Link
                href="/events"
                className="bg-secondary text-secondary-foreground border border-border px-8 py-4 rounded-full font-medium text-lg hover:bg-secondary/80 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                View Upcoming Events
              </Link>
            </div>
          </div>
        </div>

        {/* Background decorative blurs */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-secondary/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Calendar size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Workshops & Events</h3>
              <p className="text-foreground/70">
                Weekly technical workshops, guest lectures, and networking events designed to elevate your skills.
              </p>
            </div>

            <div className="bg-background border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Code size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Hackathons</h3>
              <p className="text-foreground/70">
                Compete in our semesterly hackathons, build amazing projects, and win exciting prizes.
              </p>
            </div>

            <div className="bg-background border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Mentorship</h3>
              <p className="text-foreground/70">
                Connect with upperclassmen and alumni who can guide you through courses and career prep.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
