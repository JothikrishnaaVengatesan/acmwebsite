import { Mail, MapPin, MessageSquare, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">Contact Us</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Have a question, want to sponsor an event, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Get in Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Email</h3>
                  <p className="text-foreground/70 mb-1">Our friendly team is here to help.</p>
                  <a href="mailto:acmsc@saveetha.ac.in" className="text-primary font-medium hover:underline">acmsc@saveetha.ac.in</a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Office</h3>
                  <p className="text-foreground/70 mb-1">Come say hello at our campus office.</p>
                  <p className="text-foreground font-medium">Computer Science Building, Room 402<br/>123 University Ave, Tech City</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Socials</h3>
                  <p className="text-foreground/70 mb-1">Follow us for updates and announcements.</p>
                  <div className="flex gap-4 mt-2">
                    <a href="https://instagram.com/SEC_ACM_Student_Chapter" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">Instagram</a>
                    <a href="mailto:acmsc@saveetha.ac.in" className="text-foreground hover:text-primary transition-colors">Email</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-background border border-border p-8 sm:p-10 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">Send a Message</h3>
            <form className="space-y-6" action="https://formspree.io/acmsc@saveetha.ac.in" method="POST">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="first-name" className="text-sm font-medium text-foreground">First name</label>
                  <input type="text" id="first-name" name="first-name" className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="last-name" className="text-sm font-medium text-foreground">Last name</label>
                  <input type="text" id="last-name" name="last-name" className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Doe" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                <input type="email" id="email" name="email" className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="john@example.com" required />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <textarea id="message" name="message" rows={4} className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="How can we help you?" required></textarea>
              </div>
              
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 sm:py-4 rounded-xl font-medium text-lg hover:bg-primary/90 transition-all shadow-md flex justify-center items-center gap-2 active:scale-95">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
