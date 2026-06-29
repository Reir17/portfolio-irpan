"use client";
import { useState, useRef } from "react";
import Image from "next/image";

export default function Navbar() {
  const [dipX, setDipX] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const navRef = useRef(null);

  // Susunan menu kiri dan kanan
  const menuKiri = [
    { name: "HOME", link: "#home" },
    { name: "ABOUT ME", link: "#about" },
    { name: "EDUCATION", link: "#education" },
  ];
  const menuKanan = [
    { name: "EXPERIENCE", link: "#experience" },
    { name: "PORTFOLIO", link: "#portfolio" },
    { name: "CONTACT", link: "#contact" },
  ];

  // Menghitung posisi kursor untuk efek melengkung (morph)
  const handleMouseEnter = (e) => {
    if (!navRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const navRect = navRef.current.getBoundingClientRect();
    
    // Mencari titik tengah teks yang sedang di-hover
    const centerX = rect.left - navRect.left + rect.width / 2;
    setDipX(centerX);
    setIsHovered(true);
  };

  return (
    <nav 
      ref={navRef}
      className="relative w-full h-32 bg-[#f4ead4] flex flex-col justify-between overflow-hidden select-none border-b-4 border-[#4a2c2a] font-serif"
    >
      {/* --- LAYER 1: GARIS LURUS (BACKGROUND STRIPES) --- */}
      <div className="absolute inset-x-0 top-11 h-12 flex flex-col justify-between pointer-events-none">
        <div className="h-2 bg-[#4a2c2a]"></div> {/* Cokelat */}
        <div className="h-2 bg-[#cf5c28]"></div> {/* Jingga Tua */}
        <div className="h-2 bg-[#f19e38]"></div> {/* Jingga Muda */}
        <div className="h-2 bg-[#569ca3]"></div> {/* Toska */}
      </div>

      {/* --- LAYER 2: EFEK MORPH / GARIS MELENGKUNG 3D --- */}
      <div 
        className="absolute top-11 h-24 pointer-events-none transition-all duration-300 ease-out z-0"
        style={{
          left: `${dipX - 150}px`, // Digeser 150px agar pas di tengah (lebar SVG 300px)
          width: "300px",
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "top",
        }}
      >
        <svg viewBox="0 0 300 90" className="w-full h-full fill-none">
          {/* Background cream penutup garis lurus */}
          <rect x="0" y="0" width="300" height="40" fill="#f4ead4" />
          
          {/* Garis lengkung */}
          <path d="M 0,4 C 75,4 75,54 150,54 C 225,54 225,4 300,4" stroke="#4a2c2a" strokeWidth="8" />
          <path d="M 0,14 C 75,14 75,64 150,64 C 225,64 225,14 300,14" stroke="#cf5c28" strokeWidth="8" />
          <path d="M 0,24 C 75,24 75,74 150,74 C 225,74 225,24 300,24" stroke="#f19e38" strokeWidth="8" />
          <path d="M 0,34 C 75,34 75,84 150,84 C 225,84 225,34 300,34" stroke="#569ca3" strokeWidth="8" />
        </svg>
      </div>

      {/* --- LAYER 3: MENU & LOGO MURNI --- */}
      <div className="relative z-10 w-full max-w-7xl mx-auto h-full flex items-center justify-between px-4 lg:px-8 font-black tracking-widest text-[#4a2c2a]">
        
        {/* Menu Kiri */}
        <div className="flex gap-4 md:gap-8 text-xs lg:text-sm pt-4">
          {menuKiri.map((item, index) => (
            <a
              key={index}
              href={item.link}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={() => setIsHovered(false)}
              className="hover:text-[#cf5c28] transition-colors duration-200 py-2 whitespace-nowrap"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* LOGO MURNI (Tanpa Box & Bayangan) */}
        <div className="relative z-20 flex items-center justify-center -rotate-2 hover:rotate-0 transition-transform duration-300">
          <Image 
            src="/logo-navbar.png" 
            alt="Logo Irpan" 
            width={240} // Ukuran sedikit diperbesar agar proporsional tanpa kotak pembungkus
            height={120} 
            className="object-contain"
            priority
          />
        </div>

        {/* Menu Kanan */}
        <div className="flex gap-4 md:gap-8 text-xs lg:text-sm pt-4">
          {menuKanan.map((item, index) => (
            <a
              key={index}
              href={item.link}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={() => setIsHovered(false)}
              className="hover:text-[#cf5c28] transition-colors duration-200 py-2 whitespace-nowrap"
            >
              {item.name}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
}