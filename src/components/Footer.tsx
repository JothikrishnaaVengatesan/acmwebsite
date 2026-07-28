import Link from "next/link";
import { FaGithub, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
              <div className="bg-white px-2.5 py-1 rounded-xl border border-border/80 shadow-sm">
                <img 
                  src="/saveetha-logo.png" 
                  alt="Saveetha Engineering College Logo" 
                  className="h-9 w-auto object-contain" 
                />
              </div>
              <div className="flex items-center gap-2">
                <img 
                  src="/acm-logo.svg" 
                  alt="ACM Logo" 
                  className="h-7 w-7 text-primary" 
                />
                <div className="flex flex-col">
                  <span className="font-display font-bold text-base tracking-tight leading-none">
                    SEC ACM
                  </span>
                  <span className="text-[10px] text-foreground/60">
                    Student Chapter
                  </span>
                </div>
              </div>
            </Link>
            <p className="text-sm text-foreground/70 mb-6 max-w-xs">
              Saveetha Engineering College ACM Student Chapter — Advancing computing as a science and profession.
            </p>
            <div className="flex gap-4 text-foreground/60">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub">
                <FaGithub size={20} />
              </a>
              <a href="https://instagram.com/SEC_ACM_Student_Chapter" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Instagram">
                <FaInstagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/events" className="hover:text-primary transition-colors">Events</Link></li>
              <li><Link href="/team" className="hover:text-primary transition-colors">Our Team</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link href="/join" className="hover:text-primary transition-colors">Membership</Link></li>
              <li><a href="https://acm.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">ACM National</a></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Code of Conduct</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Stay Updated</h3>
            <p className="text-sm text-foreground/70 mb-4">
              Subscribe to our newsletter for the latest event updates and tech news.
            </p>
            <form className="flex flex-col gap-2" action="https://formspree.io/acmsc@saveetha.ac.in" method="POST">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                required
              />
              <button 
                type="submit" 
                className="w-full bg-foreground text-background px-4 py-2 rounded-lg font-medium text-sm hover:bg-foreground/90 transition-colors shadow-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">
            &copy; {new Date().getFullYear()} ACM Student Chapter. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-foreground/60">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
