"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { CorrectOverlay } from "@/components/correct-overlay"
import { generateMathQuestion, randomPraise, type MathQuestion } from "@/lib/game-data"
import { playCorrect, playWrong } from "@/lib/sounds"
import { cn } from "@/lib/utils"

export function PhaseMath({ onComplete }: { onComplete: () => void }) {
  const [question, setQuestion] = useState<MathQuestion>(() => generateMathQuestion())
  const [selected, setSelected] = useState<number | null>(null)
  const [wrong, setWrong] = useState<number | null>(null)
  const [praise, setPraise] = useState("")
  const [done, setDone] = useState(false)

  const handleAnswer = useCallback(
    (value: number) => {
      if (done) return
      if (value === question.answer) {
        playCorrect()
        setSelected(value)
        setDone(true)
        setPraise(randomPraise())
        setTimeout(() => onComplete(), 1800)
      } else {
        playWrong()
        setWrong(value)
        setTimeout(() => setWrong(null), 600)
      }
    },
    [question.answer, done, onComplete],
  )

  return (
    <div className="relative flex flex-col items-center gap-8 rounded-[2rem] bg-card p-6 sm:p-10 shadow-xl shadow-primary/10">
      {done && <CorrectOverlay message={praise} />}

      <div className="flex flex-col items-center gap-2 text-center">
        <span className="rounded-full bg-primary/10 px-4 py-1 font-heading text-sm font-bold text-primary">
          Fase 1 · Matemática
        </span>
        <h2 className="font-heading text-2xl font-bold text-foreground text-balance">Quanto dá esta conta?</h2>
      </div>

      <div className="flex items-center justify-center rounded-3xl bg-secondary/20 px-8 py-6">
        <span className="font-heading text-5xl sm:text-6xl font-bold text-foreground tabular-nums">
          {question.expression} = ?
        </span>
      </div>

      <div className="grid w-full grid-cols-3 gap-3 sm:gap-4">
        {question.options.map((opt) => (
          <Button
            key={opt}
            onClick={() => handleAnswer(opt)}
            disabled={done}
            className={cn(
              "h-24 sm:h-28 rounded-3xl font-heading text-4xl font-bold shadow-lg transition-transform active:scale-95 hover:scale-105",
              selected === opt && "bg-success hover:bg-success",
              wrong === opt && "animate-wiggle bg-destructive hover:bg-destructive",
            )}
          >
            {opt}
          </Button>
        ))}
      </div>
    </div>
  )
}
