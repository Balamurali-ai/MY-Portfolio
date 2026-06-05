import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-brand-purple/10 bg-[#0F0F1A]/80 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        {/* Copyright */}
        <p className="text-xs text-brand-subtext/60 font-mono">
          &copy; {currentYear} Balamurali S. All rights reserved.
        </p>

        {/* Brand Credit */}
        <p className="text-xs text-brand-subtext/60 font-mono flex items-center justify-center gap-1">
          Designed and Developed by Balamurali S
        </p>
      </div>
    </footer>
  );
}
