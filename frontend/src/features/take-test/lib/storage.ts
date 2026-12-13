type Answers = Record<string, string[]>
export function restore(key: string): Answers {
  try {
    const raw = JSON.parse(sessionStorage.getItem(key) ?? '{}')
    if (
      raw &&
      typeof raw === 'object' &&
      !Array.isArray(raw) &&
      Object.values(raw).every((a) => Array.isArray(a) && a.every((id) => typeof id === 'string'))
    )
      return raw
  } catch {
    return {}
  }
  return {}
}

export function persist(key: string, answers?: Answers) {
  try {
    if (answers) sessionStorage.setItem(key, JSON.stringify(answers))
    else sessionStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}
