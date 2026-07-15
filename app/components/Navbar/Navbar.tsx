import Link from "next/link";
import { Search, ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full flex justify-center items-center pt-8 z-50">
      <nav className="flex items-center gap-1 bg-[#222222]/80 backdrop-blur-md rounded-full px-1.5 py-1.5 border border-white/10 shadow-xl">
        <Link 
          href="/" 
          className="px-5 py-2 text-sm font-medium text-white bg-white/10 rounded-full transition-colors"
        >
          Home
        </Link>
        <Link 
          href="/about" 
          className="px-5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
        >
          About
        </Link>
        <Link 
          href="/work" 
          className="px-5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
        >
          Work
        </Link>
        <Link 
          href="/blog" 
          className="px-5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
        >
          Blog
        </Link>
        <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors group">
          More
          <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition-colors" />
        </button>

        {/* Separator / Spacer */}
        <div className="w-4" />

        <button className="px-5 py-2 text-sm font-medium text-gray-300 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/5">
          Book a Call
        </button>
      </nav>
      
      {/* Search Button outside the main pill */}
      <button className="ml-4 p-3 bg-[#222222]/80 backdrop-blur-md border border-white/10 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-all shadow-xl">
        <Search className="w-4 h-4" />
      </button>
    </div>
  );
}
