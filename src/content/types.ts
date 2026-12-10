export type Lang = 'en' | 'es'

/** One string in both languages. */
export type Pair = { en: string; es: string }

export type Lane = 'people' | 'agent' | 'data'

export type Step = {
  lane: Lane
  /** `gate` waits for a person, `limit` is a hard limit the agent works under. */
  kind: 'step' | 'gate' | 'limit'
  title: Pair
  more?: Pair
  /** Label of the button a person presses to let the run continue. */
  approve?: Pair
}

export type System = {
  id: string
  name: Pair
  status: Pair
  what: Pair
  steps: Step[]
  safe: Pair | null
  stack: Pair[]
}

export type Team = 'rentals' | 'clips' | 'sales' | 'skills'

export type Agent = { team: Team; name: string; text: Pair }

export type Job = { when: Pair; org: string; place: Pair; title: Pair; points: Pair[] }

export type Shot = {
  src: string
  alt: Pair
  w: number
  h: number
  logo?: boolean
  objectPosition?: string
  aspectRatio?: string
}

export type Chapter = {
  year: Pair
  title: Pair
  paras: { text: Pair; tribute?: boolean }[]
  shots?: { kind: string; images: Shot[] }
  next?: boolean
}
