import { StarIcon } from "@/components/star-icon"
import { cn } from "@/lib/utils"

export function GameHeader({
  stars,
  currentPhase,
  totalPhases = 4,
}: {
  stars: number
  currentPhase: number
  totalPhases?: number
}) {
  const progress = (stars / totalPhases) * 100

  return (
    <header className="w-full max-w-2xl mx-auto px-4 pt-4">
      <div className="flex items-center justify-between gap-3 rounded-3xl bg-card p-3 shadow-lg shadow-primary/10">
        {/* Contador de estrelas */}
        <div className="flex items-center gap-1.5 rounded-2xl bg-secondary/30 px-3 py-2">
          <StarIcon className="size-6 text-star drop-shadow" />
          <span className="font-heading text-xl font-bold text-foreground tabular-nums">{stars}</span>
        </div>

        {/* Barra de progresso */}
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between px-1">
            <span className="font-heading text-sm font-semibold text-muted-foreground">
              Fase {Math.min(currentPhase, totalPhases)} de {totalPhases}
            </span>
            <div className="flex gap-1">
              {Array.from({ length: totalPhases }).map((_, i) => (
                <StarIcon
                  key={i}
                  filled={i < stars}
                  className={cn("size-4 transition-colors", i < stars ? "text-star" : "text-muted-foreground/30")}
                />
              ))}
            </div>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
