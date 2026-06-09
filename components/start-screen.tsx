"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { StarIcon } from "@/components/star-icon"

export function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative flex w-full max-w-2xl flex-col items-center gap-6 rounded-[2.5rem] bg-card p-8 text-center shadow-2xl shadow-primary/20">
      {/* estrelas decorativas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
        {[
          { top: "10%", left: "8%", size: "size-8", delay: "0s" },
          { top: "16%", left: "85%", size: "size-6", delay: "0.4s" },
          { top: "70%", left: "5%", size: "size-5", delay: "0.8s" },
          { top: "78%", left: "90%", size: "size-7", delay: "0.2s" },
        ].map((s, i) => (
          <StarIcon
            key={i}
            className={`absolute ${s.size} text-star/60 animate-float`}
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
      </div>

      <Image
        src="/images/heroi.png"
        alt="Personagem do jogo, uma criança sorridente"
        width={200}
        height={200}
        priority
        className="size-40 sm:size-48 object-contain animate-float drop-shadow-xl"
      />

      <div className="flex flex-col items-center gap-2">
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground text-balance leading-tight">
          A Jornada das Estrelas
        </h1>
        <p className="max-w-md text-pretty font-sans text-lg leading-relaxed text-muted-foreground">
          Complete 4 missões mágicas e conquiste todas as estrelas douradas!
        </p>
      </div>

      <div className="flex items-center gap-2">
        {[...Array(4)].map((_, i) => (
          <StarIcon key={i} className="size-7 text-star" />
        ))}
      </div>

      <Button
        onClick={onStart}
        className="h-16 rounded-3xl px-12 font-heading text-2xl font-bold shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
      >
        Começar a Jornada!
      </Button>
    </div>
  )
}
