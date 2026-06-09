"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import confetti from "canvas-confetti"
import { Button } from "@/components/ui/button"
import { StarIcon } from "@/components/star-icon"
import { playFanfare } from "@/lib/sounds"

export function VictoryScreen({ onPlayAgain }: { onPlayAgain: () => void }) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    playFanfare()

    const duration = 8000
    const end = Date.now() + duration
    const colors = ["#f5c518", "#3b82f6", "#22c55e", "#ec4899", "#e63946"]

    // Explosões iniciais (fogos de artifício)
    const fireworks = () => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { x: Math.random(), y: Math.random() * 0.4 },
        colors,
        startVelocity: 45,
      })
    }
    fireworks()
    const fwInterval = setInterval(fireworks, 800)

    // Chuva contínua de confetes laterais
    intervalRef.current = setInterval(() => {
      if (Date.now() > end) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        clearInterval(fwInterval)
        return
      }
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      })
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      })
    }, 200)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      clearInterval(fwInterval)
    }
  }, [])

  return (
    <div className="relative flex w-full max-w-2xl flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-card p-8 text-center shadow-2xl shadow-primary/20">
      {/* estrelas douradas caindo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
        {[...Array(14)].map((_, i) => (
          <StarIcon
            key={i}
            className="absolute size-6 text-star animate-star-fall"
            style={{
              left: `${(i * 7 + 4) % 100}%`,
              top: "-10%",
              animationDuration: `${3 + (i % 4)}s`,
              animationDelay: `${(i % 7) * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-5">
        <Image
          src="/images/heroi.png"
          alt="Criança comemorando com alegria"
          width={200}
          height={200}
          className="size-44 object-contain animate-float drop-shadow-xl"
        />

        <div className="flex items-center gap-2">
          {[...Array(4)].map((_, i) => (
            <StarIcon
              key={i}
              className="size-10 text-star drop-shadow animate-pop-in"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground text-balance leading-tight">
          PARABÉNS!
        </h1>
        <p className="max-w-md text-pretty font-heading text-2xl font-semibold leading-snug text-primary">
          Você completou todas as missões!
        </p>

        <Button
          onClick={onPlayAgain}
          className="mt-2 h-16 rounded-3xl px-12 font-heading text-2xl font-bold shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
        >
          Jogar Novamente
        </Button>
      </div>
    </div>
  )
}
