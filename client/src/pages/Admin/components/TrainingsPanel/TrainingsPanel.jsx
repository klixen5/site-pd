export default function TrainingsPanel({ submitTrain, trainForm, setTrainForm, trainings, deleteTrain }) {
  return (
    <div className="admin-section card">
      <h2>Новая запись об обучении</h2>
      <form onSubmit={submitTrain} className="admin-form">
        <label>
          Название
          <input
            value={trainForm.name}
            onChange={e => setTrainForm({ ...trainForm, name: e.target.value })}
            required
          />
        </label>
        <label>
          Описание
          <textarea
            value={trainForm.description}
            onChange={e => setTrainForm({ ...trainForm, description: e.target.value })}
            rows={3}
          />
        </label>
        <label>
          Периодичность
          <input
            value={trainForm.frequency}
            onChange={e => setTrainForm({ ...trainForm, frequency: e.target.value })}
            required
          />
        </label>
        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>

      <h3>Список</h3>
      <ul className="admin-list">
        {trainings.map(t => (
          <li key={t.id}>
            <span>{t.name}</span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => deleteTrain(t.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
