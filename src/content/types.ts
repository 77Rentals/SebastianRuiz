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
  /** Label of the button a person presses when the run is played step by step. */
  approve?: Pair
}

export type System = {
  id: string
  /** `core` = transferable systems shown first; `more` = listed under "More builds". */
  group: 'core' | 'more'
  /** Short label for the tab. */
  tab: Pair
  name: Pair
  status: Pair
  /** One small line naming where it is deployed, when that is a company of his. */
  deployedAt?: Pair
  facts: { what: Pair; where: Pair; safeguard: Pair }
  steps: Step[]
  stack: Pair[]
}

export type Capability = 'platforms' | 'pricing' | 'comms' | 'content' | 'ops' | 'media' | 'infra' | 'sales' | 'skills'

export type Agent = {
  capability: Capability
  /** The real identifier, shown small as proof. */
  name: string
  /** What it does, in plain words: the main label. */
  role: Pair
  text: Pair
}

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
