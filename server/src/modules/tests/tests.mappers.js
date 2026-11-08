export function rowToTestMeta(row) {
  return {
    id: Number(row.id),
    title: row.title,
    description: row.description,
    category: row.category,
    questions: Number(row.questions_count),
    passingScore: Number(row.passing_score),
    timeLimit: Number(row.time_limit_minutes)
  }
}
