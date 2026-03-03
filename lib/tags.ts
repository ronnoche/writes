export const TAG_FILTER_ORDER = [
  'Thoughts',
  'Philosophy',
  'Psychology',
  'Technology',
  'Learning',
  'Misc',
] as const

export type CanonicalTag = (typeof TAG_FILTER_ORDER)[number]

export const TAG_ALIASES: Record<string, CanonicalTag> = {
  Personal: 'Thoughts',
  Pedagogy: 'Learning',
  Education: 'Learning',
  Politics: 'Misc',
}
