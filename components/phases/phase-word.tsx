"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { CorrectOverlay } from "@/components/correct-overlay"
import { generateWordQuestion, randomPraise, type WordQuestion } from "@/lib/game-data"
import { playCorrect, playWrong } from "@/lib/sounds"
import { cn } from "@/lib/utils"

export function PhaseWord({ onComplete }: { onComplete: () => void }) {
  const [question] = useState<WordQuestion>(() => generateWordQuestion())
  const [selected, setSelected] = useState<string | null>(null)
  const [wrong, setWrong] = useState<string | null>(null)
  const [praise, setPraise] = useState("")
  const [done, setDone] = useState(false)

  const handleAnswer = useCallback(
    (letter: string) => {
      if (done) return
      if (letter === question.missing) {
        playCorrect()
        setSelected(letter)
        setDone(true)
        setPraise(randomPraise())
        setTimeout(() => onComplete(), 1800)
      } else {
        playWrong()
        setWrong(letter)
        setTimeout(() => setWrong(null), 600)
      }
    },
    [question.missing, done, onComplete],
  )

  // Mostra a palavra; quando acertar, preenche a letra
  const revealed = done ? question.word : question.display

  return (
    <div className="relative flex flex-col items-center gap-8 rounded-[2rem] bg-card p-6 sm:p-10 shadow-xl shadow-primary/10">
      {done && <CorrectOverlay message={praise} />}

      <div className="flex flex-col items-center gap-2 text-center">
        <span className="rounded-full bg-accent/15 px-4 py-1 font-heading text-sm font-bold text-accent">
          Fase 2 · Palavras
        </span>
        <h2 className="font-heading text-2xl font-bold text-foreground text-balance">Complete a palavra!</h2>
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-3 rounded-3xl bg-secondary/20 px-6 py-6">
        {revealed.split("").map((char, i) => (
          <span
            key={i}
            className={cn(
              "flex size-14 sm:size-16 items-center justify-center rounded-2xl font-heading text-4xl sm:text-5xl font-bold",
              char === "_"
                ? "border-4 border-dashed border-primary/40 text-transparent"
                : "bg-card text-foreground shadow",
              done && question.display[i] === "_" && "animate-pop-in bg-success text-success-foreground",
            )}
          >
            {char === "_" ? "?" : char}
          </span>
        ))}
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
