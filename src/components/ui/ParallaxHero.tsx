"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { images } from "@/src/types/images";

export default function ParallaxHero() {
  const { scrollY } = useScroll();

  const smooth = useSpring(scrollY, {
    damping: 50,
    stiffness: 80,
  });

  const bgY = useTransform(smooth, (v) => v * 0.02);
  const mountainsY = useTransform(smooth, (v) => v * 0.05);
  const templeY = useTransform(smooth, (v) => v * 0.12);
  const vegetationY = useTransform(smooth, (v) => v * 0.18);

  return (
    <section className="relative h-screen overflow-hidden pt-20">

      <motion.div
        className="absolute inset-0 -z-50 scale-110"
        style={{
          backgroundImage: `url(${images.mainBanner.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          y: bgY,
        }}
      />

      <motion.div
        className="absolute inset-0 -z-40 scale-110"
        style={{
          backgroundImage: `url(${images.mountains.src})`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
          y: mountainsY,
        }}
      />

      <motion.div
        className="absolute inset-0 -z-30 scale-105"
        style={{
          backgroundImage: `url(${images.houseHill.src})`,
          backgroundSize: "cover",
          backgroundPosition: "bottom center",
          backgroundRepeat: "no-repeat",
          y: templeY,
        }}
      />

      <motion.div
        className="absolute inset-0 -z-20 scale-110"
        style={{
          backgroundImage: `url(${images.vegetation.src})`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
          y: vegetationY,
        }}
      />

      {/* overlay pra leitura */}
      <div className="absolute inset-0 bg-black/30 z-0" />

      <div className="relative z-10 flex items-center h-full px-10">

        <div className="text-white">

          {/* TITULO + BADGE INLINE */}
          <h1 className="text-6xl font-[var(--font-playfair)] leading-[0.9]">
            APRENDA
            <span className="flex items-end gap-5 mt-2">
              INGLÊS
              <span className="text-[20px] tracking-[0.3em] text-white/70 border border-white/40 px-2 py-[2px] translate-y-[-6px]">
                ONLINE
              </span>
            </span>
          </h1>

          {/* LINHA */}
          <div className="w-110 h-[2px] bg-white mt-6 opacity-90" />

          {/* TEXTO */}
          <p className="mt-6 text-gray-200 leading-relaxed max-w-md">
            Aprender inglês não precisa ser complicado. Aqui você evolui de forma natural,
            com constância, clareza e um método pensado para fazer você realmente entender
            o idioma — não só decorar palavras, mas pensar nele.
          </p>

          {/* BOTÃO */}
          <button className="mt-8 px-10 py-2 bg-white text-black rounded-full text-sm tracking-wide transition hover:bg-white/80">
            Ver mais
          </button>

        </div>

      </div>

    </section>
  );
}