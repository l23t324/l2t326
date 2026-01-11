import React from 'react';
import { 
  FaYoutube, 
  FaSpotify, 
  FaApple, 
  FaHeadphonesAlt 
} from 'react-icons/fa';
import { SiTidal } from 'react-icons/si';
import logo from '/louie_t_logo.svg';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    /* Changed h-screen to min-h-screen and removed overflow-hidden to allow scrolling */
    <div className="min-h-screen w-full bg-[#1a1a1a] text-[#f2f2f2] flex flex-col items-center justify-between font-sans selection:bg-red-600">
      
      {/* Dynamic spacer that shrinks on small mobile heights */}
      <div className="h-10 md:h-20 shrink-0"></div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center text-center w-full px-6 py-8">
        
        {/* Logo Container - Responsive widths */}
        <div className="w-full max-w-[90vw] md:max-w-3xl border-t-[1.5px] border-b-[1.5px] border-white/80 py-6 md:py-8 flex justify-center items-center mb-6 md:mb-8">
          <img 
            src={logo} 
            alt="Louie T" 
            className="h-auto w-full max-w-[300px] md:max-w-xl object-contain"
          />
        </div>
        
        {/* Subtitle - Wrapping enabled for narrow screens */}
        <p className="text-lg md:text-3xl font-light tracking-[0.2em] md:tracking-[0.4em] uppercase text-white/90 mb-10 md:mb-12 max-w-xs md:max-w-none">
          Musician <span className="mx-1 md:mx-2">·</span> Composer <span className="mx-1 md:mx-2">·</span> Animator
        </p>

        {/* Social Icons - Slightly smaller on mobile to prevent overflow */}
        <div className="flex flex-wrap gap-8 md:gap-12 items-center justify-center">
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF0000] transition-colors">
            <FaYoutube className="text-3xl md:text-5xl" />
          </a>
          <a href="https://spotify.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1DB954] transition-colors">
            <FaSpotify className="text-3xl md:text-5xl" />
          </a>
          <a href="https://apple.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#fc3c44] transition-colors">
            <FaApple className="text-3xl md:text-5xl" />
          </a>
          <a href="https://music.amazon.com/" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
            <FaHeadphonesAlt className="text-3xl md:text-[45px]" />
          </a>
          <a href="https://tidal.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
            <SiTidal className="text-2xl md:text-4xl" />
          </a>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="w-full mt-auto">
        <div className="border-t-[3px] md:border-t-[4px] border-[#d83a2d] w-full mb-6 md:mb-10"></div>
        
        <p className="text-center text-[10px] md:text-sm text-white/60 uppercase tracking-[0.15em] md:tracking-[0.2em] font-medium px-4 pb-8 md:pb-12 leading-loose">
          © {currentYear} LOUIS TURUDICH III —{' '}
          <a 
            href="https://kneewallstudios.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-white underline-offset-4 hover:underline transition-all whitespace-nowrap"
          >
            KNEE WALL STUDIOS®
          </a>{' '}
          <span className="block md:inline">All rights reserved.</span>
        </p>
      </footer>
    </div>
  );
}

export default App;