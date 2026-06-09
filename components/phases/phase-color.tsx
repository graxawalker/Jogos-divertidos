"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { CorrectOverlay } from "@/components/correct-overlay"
import { generateColorQuestion, randomPraise, type ColorQuestion, type ColorOption } from "@/lib/game-data"
import { playCorrect, playWrong } from "@/lib/sounds"
import { cn } from "@/lib/utils"

export function PhaseColor({ onComplete }: { onComplete: () => void }) {
  const [question] = useState<ColorQuestion>(() => generateColorQuestion())
  const [selected, setSelected] = useState<string | null>(null)
  const [wrong, setWrong] = useState<string | null>(null)
  const [praise, setPraise] = useState("")
  const [done, setDone] = useState(false)

  const handleAnswer = useCallback(
    (color: ColorOption) => {
      if (done) return
      if (color.name === question.correctColor.name) {
        playCorrect()
        setSelected(color.name)
        setDone(true)
        setPraise(randomPraise())
        setTimeout(() => onComplete(), 1800)
      } else {
        playWrong()
        setWrong(color.name)
        setTimeout(() => setWrong(null), 600)
      }
    },
    [question.correctColor.name, done, onComplete],
  )

  return (
    <div className="relative flex flex-col items-center gap-8 rounded-[2rem] bg-card p-6 sm:p-10 shadow-xl shadow-primary/10">
      {done && <CorrectOverlay message={praise} />}

      <div className="flex flex-col items-center gap-2 text-center">
        <span className="rounded-full bg-success/15 px-4 py-1 font-heading text-sm font-bold text-success">
          Fase 3 · Cores
        </span>
        <h2 className="font-heading text-2xl font-bold text-foreground text-balance">
          Qual é a cor de: {question.object}?
        </h2>
      </div>

      <div
        className={cn(
          "flex items-center justify-center rounded-3xl bg-secondary/20 p-4 transition-all duration-500",
          done && "scale-110 ring-8 ring-star/60",
        )}
      >
        <Image
          src={`/images/${question.emojiName}.png`}
          alt={question.object}
          width={160}
          height={160}
          className="size-32 sm:size-40 object-contain animate-float"
        />
      </div>

      <div className="grid w-full grid-cols-2 gap-3 sm:gap-4">
        {question.options.map((opt) => (
          <button
            key={opt.name}
            onClick={() => handleAnswer(opt)}
            disabled={done}
            className={cn(
              "flex items-center gap-3 rounded-3xl border-4 border-transparent bg-muted p-4 shadow-lg transition-transform active:scale-95 hover:scale-105 disabled:cursor-default",
              selected === opt.name && "border-success ring-4 ring-success/30",
              wrong === opt.name && "animate-wiggle border-destructive",
            )}
          >
            <span
              className="size-12 shrink-0 rounded-2xl border-2 border-foreground/10 shadow-inner"
              style={{ backgroundColor: opt.hex }}
            />
            <span className="font-heading text-xl font-bold text-foreground">{opt.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
