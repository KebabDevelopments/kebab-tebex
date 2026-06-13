import Link from 'next/link';
import { Disc3, Twitter, Youtube, Github } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 glass-strong">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-kebab-primary to-kebab-secondary flex items-center justify-center">
                <Disc3 className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-bold text-2xl gradient-text">
                KEBAB RP
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              The ultimate FiveM roleplay experience. Join thousands of players in Los Santos.
            </p>
            <div className="flex gap-4">
              <a
                href="https://discord.gg/kebabroleplay"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass hover:bg-[#5865F2] transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com/kebabroleplay"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass hover:bg-[#1DA1F2] transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com/kebabroleplay"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass hover:bg-[#FF0000] transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/store" className="text-gray-400 hover:text-white transition-colors">Store</Link></li>
              <li><Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link href="/news" className="text-gray-400 hover:text-white transition-colors">News</Link></li>
              <li><Link href="/rules" className="text-gray-400 hover:text-white transition-colors">Rules</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Community</h3>
            <ul className="space-y-2">
              <li><Link href="/community" className="text-gray-400 hover:text-white transition-colors">Staff Team</Link></li>
              <li><a href="https://discord.gg/kebabroleplay" className="text-gray-400 hover:text-white transition-colors">Discord</a></li>
              <li><Link href="/community/applications" className="text-gray-400 hover:text-white transition-colors">Applications</Link></li>
              <li><Link href="/community/reports" className="text-gray-400 hover:text-white transition-colors">Reports</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refund" className="text-gray-400 hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} KEBAB ROLEPLAY. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Not affiliated with Rockstar Games or Take-Two Interactive.
          </p>
        </div>
      </div>
    </footer>
  );
}
