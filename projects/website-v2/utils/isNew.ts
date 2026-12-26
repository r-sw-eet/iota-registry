export const NEW_DAYS = 30

const DAY_MS = 86_400_000

export function isNew(foundAt: string | null | undefined, now = Date.now()): boolean {
  if (!foundAt) return false
  const age = now - Date.parse(foundAt)
  return age >= 0 && age < NEW_DAYS * DAY_MS
}

/** A team is new only when all its projects are: a known team with one new project is not. */
export function isNewTeam(projects: { addedAt?: string | null }[], now = Date.now()): boolean {
  return projects.length > 0 && projects.every(p => isNew(p.addedAt, now))
}
