import { FaLinkedin } from "react-icons/fa";

const coreTeam = [
  {
    name: "Mr. Jothikrishnaa V",
    role: "Chair",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=JV&backgroundColor=2563eb&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Vishal S",
    role: "Vice Chair",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=VS&backgroundColor=1d4ed8&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Sanjit P",
    role: "Secretary",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=SP&backgroundColor=3b82f6&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Lakshmi Priya V",
    role: "Treasurer",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=LPV&backgroundColor=6366f1&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Mr. Gokul Sharan R",
    role: "Membership Chair",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=GSR&backgroundColor=8b5cf6&textColor=ffffff",
    links: { linkedin: "#" },
  },
];

const additionalLeaders = [
  {
    name: "Mr. Shri Sai Aravind R",
    role: "Head – Research & Publication",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=SSAR&backgroundColor=0ea5e9&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Nemaleshwar H",
    role: "Head – Hackathon & Coding",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=NH&backgroundColor=0284c7&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Karthick Raja K",
    role: "Co-Head – Hackathon & Coding",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=KRK&backgroundColor=0369a1&textColor=ffffff",
    links: { linkedin: "#" },
  },
  {
    name: "Mohamed Anas",
    role: "Co-Head – Technical Events",
    image: "https://api.dicebear.com/7.x/initials/svg?seed=MA&backgroundColor=075985&textColor=ffffff",
    links: { linkedin: "#" },
  },
];

function TeamCard({
  member,
  index,
  accent,
}: {
  member: (typeof coreTeam)[0];
  index: number;
  accent?: boolean;
}) {
  return (
    <div
      className={`relative bg-background border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group ${
        accent ? "border-primary/30" : "border-border"
      }`}
    >
      {/* Rank badge */}
      <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Avatar area */}
      <div
        className="h-44 flex justify-center items-end overflow-hidden pt-4"
        style={{
          background: accent
            ? "linear-gradient(135deg, rgba(37,99,235,0.08), rgba(99,102,241,0.06))"
            : "linear-gradient(135deg, rgba(241,245,249,1), rgba(226,232,240,0.5))",
        }}
      >
        <img
          src={member.image}
          alt={member.name}
          className="w-28 h-28 rounded-full object-cover border-4 border-background shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1"
        />
      </div>

      {/* Info */}
      <div className="p-6 text-center">
        <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full mb-3 uppercase tracking-wider">
          {member.role}
        </div>
        <h3 className="text-lg font-display font-bold text-foreground mb-4">
          {member.name}
        </h3>
        <div className="flex justify-center gap-3 text-foreground/40">
          {member.links.linkedin && (
            <a
              href={member.links.linkedin}
              className="hover:text-primary transition-colors p-1.5 rounded-full hover:bg-primary/10"
            >
              <FaLinkedin size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TeamPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Our People
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">
            Meet the Team
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            The dedicated leaders behind SEC ACM Student Chapter, driving
            innovation, events, and community growth.
          </p>
        </div>

        {/* Faculty Sponsor */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 sm:p-12 border border-primary/15 mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="relative">
              <img
                src="https://api.dicebear.com/7.x/initials/svg?seed=NG&backgroundColor=1e40af&textColor=ffffff"
                alt="Dr. Nagappan Govindarajan"
                className="w-24 h-24 rounded-full bg-secondary border-4 border-background shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs">
                ★
              </div>
            </div>
            <div className="text-center sm:text-left">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full mb-2 uppercase tracking-wider">
                Faculty Sponsor
              </div>
              <h3 className="text-xl font-display font-bold text-foreground">
                Dr. Nagappan Govindarajan
              </h3>
              <p className="text-foreground/60 text-sm mt-1 max-w-md">
                Guiding the SEC ACM Student Chapter with academic expertise and
                industry insight.
              </p>
            </div>
          </div>
        </div>

        {/* Core Leadership */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-primary rounded-full" />
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Core Leadership
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {coreTeam.map((member, i) => (
              <TeamCard
                key={member.name}
                member={member}
                index={i}
                accent={i === 0}
              />
            ))}
          </div>
        </div>

        {/* Additional Leadership Roles */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-accent rounded-full" />
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Additional Leadership
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalLeaders.map((member, i) => (
              <TeamCard
                key={member.name}
                member={member}
                index={coreTeam.length + i}
              />
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="bg-secondary/30 rounded-3xl p-8 sm:p-12 border border-border text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            Want to be part of the team?
          </h2>
          <p className="text-foreground/60 mb-6 max-w-lg mx-auto">
            We&apos;re always looking for passionate individuals to join our
            chapter and help shape the future of tech at SEC.
          </p>
          <a
            href="/join"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Join SEC ACM →
          </a>
        </div>
      </div>
    </div>
  );
}
