import { BookOpen, Award, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">About Us</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Learn about our chapter's history, our mission, and our affiliation with the national Association for Computing Machinery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="bg-secondary/50 rounded-3xl p-8 border border-border h-full flex flex-col justify-center">
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-foreground/80 text-lg leading-relaxed mb-6">
              Our mission is to foster a community of students passionate about computing and technology. We aim to bridge the gap between academic theory and industry practice through hands-on workshops, technical projects, and professional networking.
            </p>
            <p className="text-foreground/80 text-lg leading-relaxed">
              We welcome students of all majors and skill levels who share an interest in computer science, software engineering, and digital innovation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-background border border-border p-6 rounded-2xl shadow-sm flex gap-4 items-start hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Target size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-2">Vision</h3>
                <p className="text-foreground/70">To be the premier technical organization on campus, empowering students to build solutions for real-world problems.</p>
              </div>
            </div>
            
            <div className="bg-background border border-border p-6 rounded-2xl shadow-sm flex gap-4 items-start hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <BookOpen size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-2">Learning</h3>
                <p className="text-foreground/70">Continuous education outside the classroom with modern tech stacks, frameworks, and methodologies.</p>
              </div>
            </div>
            
            <div className="bg-background border border-border p-6 rounded-2xl shadow-sm flex gap-4 items-start hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Award size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-2">Excellence</h3>
                <p className="text-foreground/70">Striving for technical excellence in our projects, hackathons, and professional endeavors.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary text-primary-foreground rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl">
          <div className="relative z-10">
            <div className="flex justify-center items-center gap-6 mb-6">
              <div className="bg-white p-3 rounded-2xl shadow-lg">
                <img src="/saveetha-logo.png" alt="Saveetha Engineering College Logo" className="h-12 sm:h-16 w-auto object-contain" />
              </div>
              <span className="text-primary-foreground/40 font-light text-2xl">×</span>
              <div className="bg-white/90 p-3 rounded-2xl shadow-lg">
                <img src="/acm-logo.svg" alt="ACM Logo" className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl font-display font-bold mb-4">Saveetha Engineering College × ACM</h2>
            <p className="max-w-3xl mx-auto text-primary-foreground/90 text-lg leading-relaxed mb-8">
              We are an officially chartered Student Chapter of the Association for Computing Machinery (ACM) at Saveetha Engineering College. Our chapter empowers SEC students with access to exclusive ACM digital libraries, global technical competitions, industry mentorship, and cutting-edge workshops.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://saveetha.ac.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-slate-900 font-medium px-6 py-3 rounded-full hover:bg-white/90 transition-colors shadow-md hover:shadow-lg active:scale-95"
              >
                Visit Saveetha Engineering College
              </a>
              <a 
                href="https://acm.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary-foreground/20 text-white border border-white/30 font-medium px-6 py-3 rounded-full hover:bg-primary-foreground/30 transition-colors shadow-md active:scale-95"
              >
                Learn about ACM National
              </a>
            </div>
          </div>
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-white/10 blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
