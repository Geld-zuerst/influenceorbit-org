import { Instagram, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <p className="text-lg font-bold mb-3">
              <span className="gradient-text">Influence</span>Orbit
            </p>
            <p className="text-sm text-muted-foreground">
              Strategic influencer marketing for brands & creators.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">Links</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-foreground transition-colors">About</button></li>
              <li><button onClick={() => scrollTo("for-creators")} className="hover:text-foreground transition-colors">For Creators</button></li>
              <li><button onClick={() => scrollTo("for-brands")} className="hover:text-foreground transition-colors">For Brands</button></li>
              <li><button onClick={() => scrollTo("for-brands")} className="hover:text-foreground transition-colors">Contact</button></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">Contact</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail size={14} />
                <a href="mailto:Influenceorbit15@gmail.com" className="hover:text-foreground transition-colors">Influenceorbit15@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:7070538208" className="hover:text-foreground transition-colors">7070538208</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">Social</p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/influence0rbit?igsh=MW5iN3Q4d2J5MnJnag==" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-primary/10 transition-colors">
                <Instagram size={16} className="text-muted-foreground" />
              </a>
              <a href="https://www.linkedin.com/in/harsh-tiwari-1110593b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-primary/10 transition-colors">
                <Linkedin size={16} className="text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 text-center space-y-1">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} InfluenceOrbit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
