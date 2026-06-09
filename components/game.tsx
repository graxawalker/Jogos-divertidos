"use client"

import { useState, useEffect, useCallback } from "react"
import { GameHeader } from "@/components/game-header"
import { StartScreen } from "@/components/start-screen"
import { VictoryScreen } from "@/components/victory-screen"
import { PhaseMath } from "@/components/phases/phase-math"
import { PhaseWord } from "@/components/phases/phase-word"
import { PhaseColor } from "@/components/phases/phase-color"
import { PhaseMatch } from "@/components/phases/phase-match"
import { playStar, resumeAudio } from "@/lib/sounds"

type Screen = "start" | "playing" | "victory"

const STORAGE_KEY = "jornada-das-estrelas-progresso"

export function Game() {
  const [screen, setScreen] = useState<Screen>("start")
  const [phaseIndex, setPhaseIndex] = useState(0) // 0..3
  const [stars, setStars] = useState(0)
  const [loaded, setLoaded] = useState(false)

  // Carregar progresso salvo localmente
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const data = JSON.parse(raw) as { phaseIndex: number; stars: number; screen: Screen }
        if (data.screen === "playing" && data.phaseIndex < 4) {
          setPhaseIndex(data.phaseIndex)
          setStars(data.stars)
          setScreen("playing")
        }
      }
    } catch {
      // ignora erros de leitura
    }
    setLoaded(true)
  }, [])

  // Salvar progresso
  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ phaseIndex, stars, screen }))
    } catch {
      // ignora
    }
  }, [phaseIndex, stars, screen, loaded])

  const handleStart = useCallback(() => {
    resumeAudio()
    setScreen("playing")
    setPhaseIndex(0)
    setStars(0)
  }, [])

  const handlePhaseComplete = useCallback(() => {
    playStar()
    setStars((s) => s + 1)
    setPhaseIndex((i) => {
      const next = i + 1
      if (next >= 4) {
        setScreen("victory")
        return i
      }
      return next
    })
  }, [])

  const handlePlayAgain = useCallback(() => {
    resumeAudio()
    setStars(0)
    setPhaseIndex(0)
    setScreen("playing")
  }, [])

  if (!loaded) {
    return <div className="min-h-dvh bg-background" />
  }

  // A key força a remontagem da fase para gerar uma nova pergunta a cada vez
  const renderPhase = () => {
    switch (phaseIndex) {
      case 0:
        return <PhaseMath key="p1" onComplete={handlePhaseComplete} />
      case 1:
        return <PhaseWord key="p2" onComplete={handlePhaseComplete} />
      case 2:
        return <PhaseColor key="p3" onComplete={handlePhaseComplete} />
      case 3:
        return <PhaseMatch key="p4" onComplete={handlePhaseComplete} />
      default:
        return null
    }
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background px-4 py-6 sm:py-10">
      {screen === "playing" && <GameHeader stars={stars} currentPhase={phaseIndex + 1} />}

      <div className="flex w-full flex-1 items-center justify-center">
        {screen === "start" && <StartScreen onStart={handleStart} />}
        {screen === "playing" && <div className="w-full max-w-2xl animate-pop-in">{renderPhase()}</div>}
        {screen === "victory" && <VictoryScreen onPlayAgain={handlePlayAgain} />}
      </div>
    </main>
  )
}
