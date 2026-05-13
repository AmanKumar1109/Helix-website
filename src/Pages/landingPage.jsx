import React, { useState } from 'react';
import helixBg from '../assets/hero.jpeg';
import heroBg from '../assets/hero.mp4';

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ['TEAM', 'SERVIZI', 'FORMAZIONE', 'BLOG', 'CONTATTI'];

  return (
    <div className="relative min-h-screen w-full font-sans bg-[#111] overflow-hidden">
      {/* ── BACKGROUND VIDEO ── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={heroBg}
        poster={helixBg}
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Gradient overlays for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-tl from-black/60 via-transparent to-transparent" />

      {/* ── MOBILE MENU OVERLAY ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          onClick={() => setMenuOpen(false)}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
            onClick={() => setMenuOpen(false)}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {navItems.map((item) => (
            <button
              key={item}
              className="text-white text-2xl font-bold tracking-widest hover:text-gray-300 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </button>
          ))}

          {/* Contact info in mobile menu */}
          <div className="mt-6 flex flex-col items-center gap-3 text-white/70 text-sm">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +39 0577 934439
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@helix.it
            </span>
          </div>
        </div>
      )}

      {/* Content wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between p-6 lg:p-12">

        {/* ── NAVIGATION ── */}
        <header className="flex items-center justify-between w-full">

          {/* Logo — always visible */}
          <div className="text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-2xl select-none">
            HELIX
          </div>

          {/* Desktop nav links — hidden on mobile */}
          <nav className="hidden xl:flex gap-3 items-center">
            {navItems.map((item) => (
              <button
                key={item}
                className="text-white text-xs font-semibold tracking-widest px-5 py-2.5 rounded-full border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-sm hover:-translate-y-0.5 shadow-sm"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Desktop contact info — hidden on mobile */}
          <div className="hidden xl:flex gap-6 items-center text-sm font-medium text-white/80 z-20">
            <span className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +39 0577 934439
            </span>
            <span className="opacity-30">|</span>
            <span className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@helix.it
            </span>
          </div>

          {/* Hamburger toggle — visible only on mobile */}
          <button
            className="xl:hidden flex flex-col justify-center items-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all backdrop-blur-sm"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white my-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </header>

        {/* ── HERO CONTENT (bottom-right, no background box) ── */}
        <main className="flex-1 flex flex-col justify-end items-end text-right pb-4 sm:pb-12 mt-20">
          <div className="max-w-2xl px-2 sm:px-0">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6 text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.8)]">
              Embrace Complexity,<br />Deliver Simplicity
            </h1>
            <p className="text-lg md:text-xl font-light mb-10 text-gray-200 tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
              Innovative solutions tailored for your business needs.<br />Elevate your brand with Helix.
            </p>
            <div className="flex flex-col sm:flex-row justify-end gap-4">
              <button className="px-8 py-4 bg-white text-black text-sm uppercase tracking-widest font-bold rounded-full hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-105 active:scale-95">
                Explore Work
              </button>
              <button className="px-8 py-4 bg-transparent text-white text-sm uppercase tracking-widest font-bold rounded-full border border-white/40 hover:bg-white/10 transition-all shadow-lg hover:scale-105 active:scale-95 backdrop-blur-sm">
                Contact Us
              </button>
            </div>
          </div>
        </main>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/50">
          <span className="text-xs uppercase tracking-widest mb-2 font-semibold">Scroll</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
