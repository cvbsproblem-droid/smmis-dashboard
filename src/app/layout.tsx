import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const serif = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Suyash Mishra - Real Estate Market Intelligence System (SMMIS)",
  description: "Lucknow Real Estate Market Analytics Engine. Designed & Engineered by Suyash Mishra (MBAHC25087, IIM Jammu Batch 2025-27).",
  authors: [{ name: "Suyash Mishra" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} font-sans bg-[#fbfbf9] text-[#1c1e22] min-h-screen antialiased selection:bg-stone-200 selection:text-[#1c1e22]`}>
        {/* Global Navigation Header - Editorial Style */}
        <header className="sticky top-0 z-50 bg-[#fbfbf9]/95 backdrop-blur-md border-b border-[#e6e5e0] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-[#1c1e22] px-3 py-1.5 rounded-sm text-white font-serif italic font-semibold text-sm shadow-sm">
                SMMIS
              </div>
              <div className="border-l border-stone-300 pl-3">
                <span className="font-serif font-bold text-stone-850 text-sm tracking-tight block">Suyash Mishra</span>
                <span className="text-[10px] text-stone-500 block -mt-1 font-mono uppercase tracking-wider">Real Estate Advisory</span>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center space-x-6 text-xs text-stone-600 font-medium">
              <div className="bg-white text-stone-700 border border-stone-200 px-3 py-1 rounded-sm text-[10px] font-bold tracking-wider font-mono">
                REGISTRY CONNECTED
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
          {children}
        </main>

        {/* Global Branding Footer */}
        <footer className="border-t border-[#e6e5e0] bg-[#fdfdfc] py-12 text-center text-xs text-stone-500 font-mono">
          <div className="max-w-7xl mx-auto px-4 space-y-3">
            <p className="text-stone-750 font-serif italic text-sm">
              Suyash Mishra - Real Estate Market Intelligence System (SMMIS)
            </p>
            <p className="text-[11px] text-stone-550 max-w-xl mx-auto font-sans leading-relaxed">
              Designed & Engineered by <span className="text-stone-850 font-bold font-serif font-sans">Suyash Mishra</span> (Roll: <span className="text-stone-850 font-semibold font-mono">MBAHC25087</span>) under the academic supervision and research directives of <span className="text-stone-850 font-bold font-sans">IIM Jammu (Batch 2025-27)</span>.
            </p>
            <p className="text-[10px] text-stone-400 mt-2 font-mono">
              © {new Date().getFullYear()} SMMIS. Platform insights are proprietary intelligence calculations.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
