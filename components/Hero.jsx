"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Hero() {
  // ==========================================
  // 👇 LOGIKA GANTI TEKS (FADE EFFECT) 👇
  // ==========================================
  const daftarPeran = ["Graphic Designer", "AI Enthusiast", "World Learner"];
  const [indexPeran, setIndexPeran] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); 
      setTimeout(() => {
        setIndexPeran((prevIndex) => (prevIndex + 1) % daftarPeran.length);
        setFade(true); 
      }, 500); 
    }, 3000); 

    return () => clearInterval(interval);
  }, [daftarPeran.length]);

  // ==========================================
  // 👇 KOTAK PENGATURAN (ABSOLUTE POSITIONING) 👇
  // ==========================================
  const config = {
    // 1. PENGATURAN FOTO HERO
    foto: {
      ukuranHP: "w-[300px] h-[450px]", 
      ukuranPC: "md:w-[130%] md:h-[130%]", 
      posisiHP: "bottom-0 left-1/2 -translate-x-1/2",
      posisiPC: "md:bottom-100% md:left-[-500px] md:translate-x-0",
      zIndex: "z-10", 
    },

    // 2. PENGATURAN GAMBAR NAMA
    nama: {
      ukuranHP: "w-[280px] h-[90px]",
      ukuranPC: "md:w-[85%] md:h-[85%]",
      posisiHP: "top-[15%] left-1/2 -translate-x-1/2", 
      posisiPC: "md:top-[-20%] md:left-[25%] md:translate-x-0", 
      zIndex: "z-20", 
    },

    // 3. PENGATURAN TEKS WELCOME RETRO
    teksWelcome: {
      ukuranHP: "text-2xl",
      ukuranPC: "md:text-3xl",
      posisiHP: "top-[35%] left-1/2 -translate-x-1/2",
      posisiPC: "md:top-[45%] md:left-[50%] md:translate-x-0",
      transformasi: "-rotate-15 skew-x-0", 
      zIndex: "z-30",
    },

    // 4. PENGATURAN TEKS PERAN (ANIMASI ROKET)
    teksPeran: {
      ukuranHP: "text-lg",
      ukuranPC: "md:text-2xl",
      posisiHP: "top-[55%] left-1/2 -translate-x-1/2",
      posisiPC: "md:top-[70%] md:left-[60%] md:translate-x-0",
      zIndex: "z-30",
    },

    // 5. PENGATURAN SOSIAL MEDIA (KANAN BAWAH)
    sosialMedia: {
      posisiHP: "bottom-6 left-1/2 -translate-x-1/2 flex-row", 
      posisiPC: "md:bottom-8 md:right-8 md:left-auto md:translate-x-0 md:flex-col", 
      zIndex: "z-40", 
    }
  };
  // ==========================================

  return (
    <section
      id="home"
      className="relative w-full h-screen pt-32 overflow-hidden bg-[#f4ead4]"
    >
      {/* 🚀 SUNTIKAN ANIMASI LINTASAN ROKET RETRO */}
      <style>{`
        @keyframes roketMeluncur {
          0%, 100% { transform: translate(0px, 0px) rotate(-3deg); }
          5% { transform: translate(-1px, 2px) rotate(-2deg); }    
          10% { transform: translate(2px, -1px) rotate(-4deg); }   
          15% { transform: translate(-2px, 1px) rotate(-3deg); }   
          45% { transform: translate(60px, -90px) rotate(-5deg); } 
          50% { transform: translate(58px, -88px) rotate(-4deg); } 
          55% { transform: translate(61px, -91px) rotate(-6deg); } 
          80% { transform: translate(20px, -30px) rotate(-3deg); } 
        }
        .animasi-roket-retro {
          animation: roketMeluncur 5s ease-in-out infinite;
        }
      `}</style>

      <div className="relative w-full max-w-[1400px] mx-auto h-full">
        
        {/* --- FOTO HERO --- */}
        <div 
          className={`absolute transition-all duration-200
            ${config.foto.ukuranHP} ${config.foto.ukuranPC}
            ${config.foto.posisiHP} ${config.foto.posisiPC}
            ${config.foto.zIndex}
          `}
        >
          <Image
            src="/foto-hero.png"
            alt="Foto Profil Irpan"
            fill
            className="object-contain object-bottom" 
            priority
          />
        </div>

        {/* --- GAMBAR NAMA --- */}
        <div 
          className={`absolute transition-all duration-200
            ${config.nama.ukuranHP} ${config.nama.ukuranPC}
            ${config.nama.posisiHP} ${config.nama.posisiPC}
            ${config.nama.zIndex}
          `}
        >
          <Image
            src="/nama.png"
            alt="Nama Irpan"
            fill
            className="object-contain object-center"
            priority
          />
        </div>

        {/* --- TEKS WELCOME --- */}
        <div 
          className={`absolute transition-all duration-200
            ${config.teksWelcome.posisiHP} ${config.teksWelcome.posisiPC}
            ${config.teksWelcome.zIndex} ${config.teksWelcome.transformasi}
          `}
        >
          <h2 
            className={`font-serif font-black tracking-widest uppercase italic text-[#cf5c28] drop-shadow-[4px_4px_0px_#4a2c2a] whitespace-nowrap
              ${config.teksWelcome.ukuranHP} ${config.teksWelcome.ukuranPC}
            `}
          >
            Welcome to <br></br>my creative universe...
          </h2>
        </div>

        {/* --- TEKS PERAN (ANIMASI MELUNCUR) --- */}
        <div 
          className={`absolute transition-all duration-200 animasi-roket-retro
            ${config.teksPeran.posisiHP} ${config.teksPeran.posisiPC}
            ${config.teksPeran.zIndex}
          `}
        >
          <div className="bg-[#569ca3] border-2 border-[#4a2c2a] px-6 py-3 rounded-md shadow-[4px_4px_0px_#4a2c2a,-4px_4px_0px_#ef4444,-10px_10px_0px_#f97316]">
            <h3 
              className={`font-serif font-bold tracking-wider text-[#f4ead4] whitespace-nowrap transition-opacity duration-500 ease-in-out
                ${fade ? "opacity-100" : "opacity-0"} 
                ${config.teksPeran.ukuranHP} ${config.teksPeran.ukuranPC}
              `}
            >
              {daftarPeran[indexPeran]}
            </h3>
          </div>
        </div>

        {/* --- TOMBOL SOSIAL MEDIA RETRO --- */}
        <div 
          className={`absolute flex gap-3 items-center md:items-end
            ${config.sosialMedia.posisiHP} ${config.sosialMedia.posisiPC}
            ${config.sosialMedia.zIndex}
          `}
        >
          {/* GITHUB */}
          <a 
            href="https://github.com/Reir17" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#cf5c28] text-[#f4ead4] border-2 border-[#4a2c2a] px-3 py-1.5 rounded font-serif font-bold text-xs md:text-sm shadow-[3px_3px_0px_#4a2c2a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#4a2c2a] transition-all duration-100"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span className="hidden sm:inline">Reir17</span>
          </a>

          {/* INSTAGRAM */}
          <a 
            href="https://www.instagram.com/irpnhrs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#569ca3] text-[#f4ead4] border-2 border-[#4a2c2a] px-3 py-1.5 rounded font-serif font-bold text-xs md:text-sm shadow-[3px_3px_0px_#4a2c2a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#4a2c2a] transition-all duration-100"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="hidden sm:inline">@irpnhrs</span>
          </a>

          {/* LINKEDIN */}
          <a 
            href="https://www.linkedin.com/in/irpan-haris-ab8738307?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#4a2c2a] text-[#f4ead4] border-2 border-[#4a2c2a] px-3 py-1.5 rounded font-serif font-bold text-xs md:text-sm shadow-[3px_3px_0px_#cf5c28] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#cf5c28] transition-all duration-100"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
        </div>

      </div>
    </section>
  );
}