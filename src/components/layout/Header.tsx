"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { images } from "@/src/types/images";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full px-6 py-4 fixed top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/40 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="flex items-center">

        <div className="flex items-center gap-2">
          <Image
            src={images.logo.src}
            alt={images.logo.alt}
            width={40}
            height={40}
          />
          <h2 className="font-[var(--font-playfair)] text-xl">
            Roommate
          </h2>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-10 text-sm font-medium">

          <a href="#" className="hover:text-gray-400 transition">
            Início
          </a>

          <a href="#" className="hover:text-gray-400 transition">
            Planos
          </a>

          <a href="#" className="hover:text-gray-400 transition">
            Comunidade
          </a>

          <a href="#" className="hover:text-gray-400 transition">
            Sobre Nós
          </a>

          <div className="flex items-center gap-3">

            <button className="px-4 py-1.5 text-white hover:text-gray-400 transition cursor-pointer">
              Login
            </button>

            <button className="px-4 py-1 rounded-full border-2 border-white hover:border-white hover:bg-white hover:text-black transition cursor-pointer">
              Cadastrar
            </button>

          </div>

        </div>

      </nav>
    </header>
  );
}