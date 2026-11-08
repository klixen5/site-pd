import { useTests } from './useTests'
import { Link } from 'react-router-dom'
import './Tests.css'

function Tests() {
  const { tests, loading, getTestStatus, getBestScore, getAttemptsCount } = useTests()

  if (loading) {
    return (
      <div className="tests-loading">
        <div className="spinner"></div>
        <p>Загрузка тестов...</p>
      </div>
    )
  }

  return (
    <div className="tests">
      <div className="tests-header">
        <h1>Тесты по охране труда</h1>
        <p>Проверьте свои знания в области охраны труда</p>
      </div>

      <div className="tests-grid">
        {tests.map(test => {
          const status = getTestStatus(test.id)
          const bestScore = getBestScore(test.id)
          const attempts = getAttemptsCount(test.id)

          return (
            <div key={test.id} className={`test-card ${status}`}>
              <div className="test-header">
                <h3>{test.title}</h3>
                <span className={`test-status ${status}`}>
                  {status === 'passed' && '✓ Сдан'}
                  {status === 'failed' && '✗ Не сдан'}
                  {status === 'not_started' && '○ Не начат'}
                </span>
              </div>

              <p className="test-description">{test.description}</p>

              <div className="test-info">
                <div className="info-item">
                  <span className="info-label">Категория:</span>
                  <span className="info-value">{test.category}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Вопросов:</span>
                  <span className="info-value">{test.questions}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Проходной балл:</span>
                  <span className="info-value">{test.passingScore}%</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Время:</span>
                  <span className="info-value">{test.timeLimit} мин</span>
                </div>
              </div>

              {attempts > 0 && (
                <div className="test-progress">
                  <div className="progress-info">
                    <span>Попыток: {attempts}</span>
                    {bestScore && <span>Лучший результат: {bestScore}%</span>}
                  </div>
                </div>
              )}

              <div className="test-actions">
                <Link to={`/test/${test.id}`} className="test-button">
                  {status === 'not_started' ? 'Начать тест' : 'Пересдать'}
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {tests.length === 0 && (
        <div className="empty-tests">
          <h3>Тесты пока не добавлены</h3>
          <p>Загляните позже - здесь появятся тесты по охране труда</p>
        </div>
      )}
    </div>
  )
}

export default Tests
