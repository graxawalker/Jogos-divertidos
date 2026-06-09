"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { CorrectOverlay } from "@/components/correct-overlay"
import { generateMatchQuestion, randomPraise, type MatchQuestion, type MatchOption } from "@/lib/game-data"
import { playCorrect, playWrong } from "@/lib/sounds"
import { cn } from "@/lib/utils"

export function PhaseMatch({ onComplete }: { onComplete: () => void }) {
  const [question] = useState<MatchQuestion>(() => generateMatchQuestion())
  const [selected, setSelected] = useState<string | null>(null)
  const [wrong, setWrong] = useState<string | null>(null)
  const [praise, setPraise] = useState("")
  const [done, setDone] = useState(false)

  const handleAnswer = useCallback(
    (opt: MatchOption) => {
      if (done) return
      if (opt.correct) {
        playCorrect()
        setSelected(opt.image)
        setDone(true)
        setPraise(randomPraise())
        setTimeout(() => onComplete(), 1800)
      } else {
        playWrong()
        setWrong(opt.image)
        setTimeout(() => setWrong(null), 600)
      }
    },
    [done, onComplete],
  )

  return (
    <div className="relative flex flex-col items-center gap-8 rounded-[2rem] bg-card p-6 sm:p-10 shadow-xl shadow-primary/10">
      {done && <CorrectOverlay message={praise} />}

      <div className="flex flex-col items-center gap-2 text-center">
        <span className="rounded-full bg-secondary/40 px-4 py-1 font-heading text-sm font-bold text-secondary-foreground">
          Fase 4 · Palavra e Imagem
        </span>
        <h2 className="font-heading text-2xl font-bold text-foreground text-balance">Qual imagem combina com:</h2>
        <div className="mt-1 rounded-2xl bg-primary px-6 py-3">
          <span className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground tracking-wide">
            {question.word}
          </span>
        </div>
      </div>

      <div className="grid w-full grid-cols-3 gap-2 sm:gap-4">
        {question.options.map((opt) => (
          <button
            key={opt.image}
            onClick={() => handleAnswer(opt)}
            disabled={done}
            className={cn(
              "flex aspect-square items-center justify-center rounded-3xl border-4 border-transparent bg-muted p-2 shadow-lg transition-transform active:scale-95 hover:scale-105 disabled:cursor-default",
              selected === opt.image && "border-success ring-4 ring-success/30 scale-105",
              wrong === opt.image && "animate-wiggle border-destructive",
            )}
          >
            <Image
              src={`/images/${opt.image}.png`}
              alt={opt.label}
              width={140}
              height={140}
              className="size-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
