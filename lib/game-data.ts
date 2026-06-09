// Dados e geradores para cada fase do jogo "A Jornada das Estrelas"

export type Phase = 1 | 2 | 3 | 4

// --- Utilitário ---
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// --- Fase 1: Matemática ---
export interface MathQuestion {
  expression: string
  answer: number
  options: number[]
}

export function generateMathQuestion(): MathQuestion {
  const isSum = Math.random() > 0.5
  let a: number
  let b: number
  let answer: number
  let expression: string

  if (isSum) {
    a = randInt(1, 5)
    b = randInt(1, 5)
    answer = a + b
    expression = `${a} + ${b}`
  } else {
    a = randInt(3, 9)
    b = randInt(1, a)
    answer = a - b
    expression = `${a} - ${b}`
  }

  const options = new Set<number>([answer])
  while (options.size < 3) {
    const delta = randInt(-2, 2)
    const candidate = answer + delta
    if (candidate >= 0 && candidate !== answer) {
      options.add(candidate)
    }
  }

  return { expression, answer, options: shuffle([...options]) }
}

// --- Fase 2: Complete a palavra ---
export interface WordQuestion {
  display: string // ex: "CA_A"
  word: string // ex: "CASA"
  missing: string // letra correta
  options: string[]
}

const wordBank: { word: string; index: number }[] = [
  { word: 'CASA', index: 2 },
  { word: 'BOLA', index: 2 },
  { word: 'GATO', index: 2 },
  { word: 'PATO', index: 2 },
  { word: 'SOL', index: 2 },
  { word: 'PEIXE', index: 1 },
  { word: 'FLOR', index: 2 },
  { word: 'LUA', index: 1 },
]

const allLetters = 'ABCDEFGHIJLMNOPRSTUV'.split('')

export function generateWordQuestion(): WordQuestion {
  const pick = wordBank[randInt(0, wordBank.length - 1)]
  const missing = pick.word[pick.index]
  const display = pick.word
    .split('')
    .map((c, i) => (i === pick.index ? '_' : c))
    .join('')

  const options = new Set<string>([missing])
  while (options.size < 3) {
    const cand = allLetters[randInt(0, allLetters.length - 1)]
    if (cand !== missing) options.add(cand)
  }

  return { display, word: pick.word, missing, options: shuffle([...options]) }
}

// --- Fase 3: Escolha a cor correta ---
export interface ColorQuestion {
  object: string
  emojiName: string // descrição p/ imagem
  correctColor: ColorOption
  options: ColorOption[]
}

export interface ColorOption {
  name: string
  hex: string
}

const colorPalette: Record<string, ColorOption> = {
  amarelo: { name: 'Amarelo', hex: '#f5c518' },
  vermelho: { name: 'Vermelho', hex: '#e63946' },
  azul: { name: 'Azul', hex: '#3b82f6' },
  verde: { name: 'Verde', hex: '#22c55e' },
  branco: { name: 'Branco', hex: '#f8fafc' },
  laranja: { name: 'Laranja', hex: '#f97316' },
  rosa: { name: 'Rosa', hex: '#ec4899' },
}

const colorObjects: { object: string; image: string; color: string }[] = [
  { object: 'Banana', image: 'banana', color: 'amarelo' },
  { object: 'Morango', image: 'morango', color: 'vermelho' },
  { object: 'Céu', image: 'ceu', color: 'azul' },
  { object: 'Folha', image: 'folha', color: 'verde' },
  { object: 'Nuvem', image: 'nuvem', color: 'branco' },
  { object: 'Laranja', image: 'laranja', color: 'laranja' },
]

export function generateColorQuestion(): ColorQuestion {
  const pick = colorObjects[randInt(0, colorObjects.length - 1)]
  const correct = colorPalette[pick.color]

  const options = new Set<ColorOption>([correct])
  const others = Object.values(colorPalette).filter((c) => c.name !== correct.name)
  const shuffledOthers = shuffle(others)
  let i = 0
  while (options.size < 4) {
    options.add(shuffledOthers[i++])
  }

  return {
    object: pick.object,
    emojiName: pick.image,
    correctColor: correct,
    options: shuffle([...options]),
  }
}

// --- Fase 4: Associe palavra e imagem ---
export interface MatchQuestion {
  word: string
  options: MatchOption[]
}

export interface MatchOption {
  label: string
  image: string
  correct: boolean
}

const matchBank: { word: string; correct: string; distractors: string[] }[] = [
  { word: 'CACHORRO', correct: 'cachorro', distractors: ['gato', 'passaro'] },
  { word: 'MAÇÃ', correct: 'maca', distractors: ['banana', 'uva'] },
  { word: 'PEIXE', correct: 'peixe', distractors: ['gato', 'passaro'] },
  { word: 'SOL', correct: 'sol', distractors: ['nuvem', 'lua'] },
  { word: 'FLOR', correct: 'flor', distractors: ['arvore', 'folha'] },
]

export function generateMatchQuestion(): MatchQuestion {
  const pick = matchBank[randInt(0, matchBank.length - 1)]
  const options: MatchOption[] = [
    { label: pick.word, image: pick.correct, correct: true },
    { label: pick.distractors[0], image: pick.distractors[0], correct: false },
    { label: pick.distractors[1], image: pick.distractors[1], correct: false },
  ]
  return { word: pick.word, options: shuffle(options) }
}

export const PRAISES = ['Muito bem!', 'Isso mesmo!', 'Você é incrível!', 'Mandou bem!', 'Que esperto(a)!']

export function randomPraise() {
  return PRAISES[randInt(0, PRAISES.length - 1)]
}
