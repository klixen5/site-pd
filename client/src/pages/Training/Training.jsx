import { useTraining } from './useTraining'
import './Training.css'

export default function Training() {
  const { types, loading } = useTraining()

  return (
    <div className="training-page">
      <div className="page-header">
        <h1>Обучение и инструктажи</h1>
        <p>Виды инструктажей и порядок их проведения</p>
      </div>

      {loading ? (
        <p className="loading">Загрузка...</p>
      ) : (
        <div className="training-list">
          {types.map((item, index) => (
            <div key={item.id} className="training-card card">
              <div className="training-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="training-content">
                <h3>{item.name}</h3>
                <p className="training-desc">{item.description}</p>
                <div className="training-frequency">
                  <strong>Периодичность:</strong> {item.frequency}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="training-info card">
        <h3>Запись на обучение</h3>
        <p>Для записи на обучение по охране труда обращайтесь в отдел кадров или напрямую в отдел охраны труда.</p>
      </div>
    </div>
  )
}
