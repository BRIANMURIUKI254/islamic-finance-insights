import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Linkedin, Youtube, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-navy text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="" className="h-12 w-12 rounded-full ring-2 ring-teal/40" />
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-teal">The</div>
                <div className="font-display font-bold text-lg">Islamic Finance Magazine</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              Authoritative coverage of Sukuk, Takaful, Islamic banking, and Halal investing — for the global Shariah-compliant finance community.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Twitter, Linkedin, Youtube, Mail].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/10 hover:bg-teal hover:text-navy flex items-center justify-center transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-teal text-sm uppercase tracking-wider mb-4">Sections</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/news" className="hover:text-teal">News</Link></li>
              <li><Link to="/markets" className="hover:text-teal">Markets</Link></li>
              <li><Link to="/category/sukuk" className="hover:text-teal">Sukuk</Link></li>
              <li><Link to="/category/takaful" className="hover:text-teal">Takaful</Link></li>
              <li><Link to="/category/halal-investing" className="hover:text-teal">Halal Investing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-teal text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-teal">About Us</Link></li>
              <li><Link to="/subscribe" className="hover:text-teal">Subscribe</Link></li>
              <li><a href="#" className="hover:text-teal">Advertise</a></li>
              <li><a href="#" className="hover:text-teal">Contact</a></li>
              <li><Link to="/admin" className="hover:text-teal">Admin</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} The Islamic Finance Magazine. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-teal">Privacy</a>
            <a href="#" className="hover:text-teal">Terms</a>
            <a href="#" className="hover:text-teal">Editorial Standards</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
