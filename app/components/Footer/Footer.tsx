import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0a0a0a] mt-24 text-white">
      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between py-16 gap-12 relative border-b border-white/10">
          
          {/* Vertical divider line for desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-[42%] w-[1px] bg-white/10"></div>
          
          {/* Left - Branding */}
          <div className="md:w-[35%] flex flex-col gap-6">
            {/* Logo placeholder - using text similar to image */}
            <div className="text-4xl font-bold tracking-tighter text-white font-playfair italic">
              GF
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">
              I&apos;m Ghulam Fareed - a full-stack developer, freelancer & problem solver. Thanks for checking out my site!
            </p>
          </div>

          {/* Right - Links */}
          <div className="md:w-[55%] grid grid-cols-2 sm:grid-cols-3 gap-8 md:pl-8">
            {/* Column 1 */}
            <div className="flex flex-col gap-4">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">General</span>
              <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">Home</Link>
              <Link href="/about" className="text-sm text-gray-300 hover:text-white transition-colors">About</Link>
              <Link href="/projects" className="text-sm text-gray-300 hover:text-white transition-colors">Projects</Link>
              <Link href="/blog" className="text-sm text-gray-300 hover:text-white transition-colors">Blog</Link>
            </div>
            
            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">Specifics</span>
              <Link href="/guestbook" className="text-sm text-gray-300 hover:text-white transition-colors">Guest Book</Link>
              <Link href="/bucket-list" className="text-sm text-gray-300 hover:text-white transition-colors">Bucket List</Link>
              <Link href="/uses" className="text-sm text-gray-300 hover:text-white transition-colors">Uses</Link>
              <Link href="/attribution" className="text-sm text-gray-300 hover:text-white transition-colors">Attribution</Link>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">More</span>
              <Link href="/book" className="text-sm text-gray-300 hover:text-white transition-colors">Book a call</Link>
              <Link href="/links" className="text-sm text-gray-300 hover:text-white transition-colors">Links</Link>
              <Link href="/rss" className="text-sm text-gray-300 hover:text-white transition-colors">RSS</Link>
              <Link href="/privacy" className="text-sm text-gray-300 hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="text-sm text-gray-300 hover:text-white transition-colors">Terms</Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-xs text-gray-500 text-center">
          <p>© {new Date().getFullYear()} Ghulam Fareed. All rights reserved.</p>
          <div className="flex items-center gap-6 font-medium">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms of Use</Link>
            <Link href="/sitemap" className="hover:text-gray-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
