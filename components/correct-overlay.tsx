import { StarIcon } from "@/components/star-icon"

export function CorrectOverlay({ message }: { message: string }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-[2rem] bg-success/90 backdrop-blur-sm animate-in fade-in zoom-in duration-300">
      <div className="relative">
        <StarIcon className="size-28 text-star drop-shadow-2xl animate-spin-slow" />
        {/* Estrelinhas ao redor */}
        {[...Array(6)].map((_, i) => (
          <StarIcon
            key={i}
            className="absolute size-6 text-star/90 animate-ping"
            style={{
              top: `${50 + 60 * Math.sin((i / 6) * Math.PI * 2)}%`,
              left: `${50 + 60 * Math.cos((i / 6) * Math.PI * 2)}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
      <p className="mt-4 font-heading text-4xl font-bold text-success-foreground text-balance text-center px-4">
        {message}
      </p>
    </div>
  )
}
