import { selectTrainings, insertTraining, removeTraining } from './trainings.repository.js'

export async function getTrainings(_req, res) {
  try {
    const r = await selectTrainings()
    res.json({ types: r.rows })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function createTraining(req, res) {
  const { name, description, frequency } = req.body || {}
  if (!name || !frequency) {
    return res.status(400).json({ error: 'Укажите название и периодичность' })
  }
  try {
    const ins = await insertTraining(name, description, frequency)
    res.json({ type: ins.rows[0] })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function deleteTraining(req, res) {
  const id = Number(req.params.id)
  try {
    await removeTraining(id)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
