import { CheckCircle2, Zap, Rocket, Terminal } from "lucide-react";

export default function JoinPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">Become a Member</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Join the largest computing community on campus. Enhance your skills, build your network, and launch your career.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start mb-20">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Why Join ACM?</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
                  <Terminal size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Technical Workshops</h3>
                  <p className="text-foreground/70">Learn modern web development, machine learning, cloud computing, and competitive programming from experienced peers and industry experts.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
                  <Rocket size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Career Opportunities</h3>
                  <p className="text-foreground/70">Access exclusive networking events with our corporate sponsors, resume reviews, and interview preparation sessions.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Project Teams</h3>
                  <p className="text-foreground/70">Collaborate with other members on open-source projects, hackathons, and software that solves real campus problems.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 bg-secondary/50 rounded-2xl p-6 border border-border">
              <h3 className="font-bold text-lg text-foreground mb-4">Membership Requirements</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 text-foreground/80 items-center"><CheckCircle2 size={18} className="text-primary shrink-0" /> Currently enrolled as a student (any major)</li>
                <li className="flex gap-3 text-foreground/80 items-center"><CheckCircle2 size={18} className="text-primary shrink-0" /> Passion for technology and computing</li>
                <li className="flex gap-3 text-foreground/80 items-center"><CheckCircle2 size={18} className="text-primary shrink-0" /> Annual dues of $15 (covers food at events and chapter swag)</li>
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-background border border-border p-8 rounded-3xl shadow-xl sticky top-28">
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Membership Application</h3>
              <p className="text-foreground/70 mb-6 text-sm">Fill out the form below to begin your membership process.</p>
              
              <form className="space-y-4" action="https://formspree.io/acmsc@saveetha.ac.in" method="POST">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-sm font-medium text-foreground">Full Name</label>
                  <input type="text" id="fullName" name="fullName" className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="studentEmail" className="text-sm font-medium text-foreground">University Email</label>
                  <input type="email" id="studentEmail" name="studentEmail" className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="major" className="text-sm font-medium text-foreground">Major</label>
                  <input type="text" id="major" name="major" className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="gradYear" className="text-sm font-medium text-foreground">Graduation Year</label>
                  <select id="gradYear" name="gradYear" className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" required>
                    <option value="">Select year</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                    <option value="2028+">2028+</option>
                  </select>
                </div>
                
                <button type="submit" className="w-full bg-primary text-primary-foreground py-3 mt-4 rounded-xl font-medium text-lg hover:bg-primary/90 transition-all shadow-md active:scale-95">
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
