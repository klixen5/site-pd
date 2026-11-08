import { pool } from '../../db/pool.js'

export function selectTrainings() {
  return pool.query(
      'SELECT id, name, description, frequency FROM trainings ORDER BY id'
    )
}

export function insertTraining(name, description, frequency) {
  return pool.query(
      `INSERT INTO trainings (name, description, frequency)
       VALUES ($1, $2, $3)
       RETURNING id, name, description, frequency`,
      [name, description || '', frequency]
    )
}

export function removeTraining(id) {
  return pool.query('DELETE FROM trainings WHERE id = $1', [id])
}
