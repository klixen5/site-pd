import { useTestPass } from './useTestPass'
import './TestPass.css'

function TestPass() {
  const {
    navigate,
    test,
    questions,
    answers,
    currentQuestion,
    setCurrentQuestion,
    loading,
    submitting,
    showResults,
    results,
    timeLeft,
    startTime,
    handleSubmit,
    handleAnswerChange,
    handleMultipleChoiceChange,
    handleNext,
    handlePrevious,
    handleExitTest,
    formatTime,
    getProgress
  } = useTestPass()

  if (loading) {
    return (
      <div className="test-loading">
        <div className="spinner"></div>
        <p>Загрузка теста...</p>
      </div>
    )
  }

  if (!test) {
    return (
      <div className="test-error">
        <h3>Тест не найден</h3>
        <p>Запрошенный тест не существует или был удален</p>
        <button onClick={() => navigate('/tests')} className="back-button">
          Вернуться к тестам
        </button>
      </div>
    )
  }

  if (!questions.length) {
    return (
      <div className="test-error">
        <h3>Нет вопросов</h3>
        <p>Для этого теста не загружены вопросы</p>
        <button type="button" onClick={() => navigate('/tests')} className="back-button">
          Вернуться к тестам
        </button>
      </div>
    )
  }

  if (showResults && results) {
    return (
      <div className="test-results">
        <div className="results-header">
          <h2>Результаты теста</h2>
          <div className={`score-badge ${results.passed ? 'passed' : 'failed'}`}>
            {results.score}% {results.passed ? '✓ Сдано' : '✗ Не сдано'}
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-item">
            <span className="stat-label">Правильных ответов:</span>
            <span className="stat-value">{results.correctCount} из {results.totalQuestions}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Проходной балл:</span>
            <span className="stat-value">{results.passingScore}%</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Время выполнения:</span>
            <span className="stat-value">{Math.round((Date.now() - startTime) / 60000)} минут</span>
          </div>
        </div>

        <div className="answers-review">
          <h3>Детальные ответы</h3>
          {results.results.map((result, index) => (
            <div key={result.questionId} className={`answer-item ${result.isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="answer-header">
                <span className="question-number">Вопрос {index + 1}</span>
                <span className={`answer-status ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                  {result.isCorrect ? '✓' : '✗'}
                </span>
              </div>
              <p className="question-text">{result.question}</p>
              <div className="answer-details">
                <div className="user-answer">
                  <strong>Ваш ответ:</strong> {Array.isArray(result.userAnswer) ? result.userAnswer.join(', ') : result.userAnswer}
                </div>
                <div className="correct-answer">
                  <strong>Правильный ответ:</strong> {Array.isArray(result.correctAnswer) ? result.correctAnswer.join(', ') : result.correctAnswer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="results-actions">
          <button onClick={() => navigate('/tests')} className="back-button">
            Вернуться к тестам
          </button>
          <button onClick={() => navigate('/profile')} className="profile-button">
            Личный кабинет
          </button>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="test-pass">
      <div className="test-header">
        <div className="test-info">
          <h2>{test.title}</h2>
          <p>Вопрос {currentQuestion + 1} из {questions.length}</p>
        </div>
        <div className="test-header-right">
          <div className="test-timer">
            <span className={`timer ${timeLeft != null && timeLeft < 300 ? 'warning' : ''}`}>
              ⏱ {formatTime(timeLeft)}
            </span>
          </div>
          <button type="button" className="test-exit-btn" onClick={handleExitTest}>
            Прервать тест
          </button>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${getProgress()}%` }}></div>
      </div>

      <div className="question-card">
        <h3 className="question-text">{question.question}</h3>

        <div className="options">
          {question.options.map((option, index) => (
            <label key={index} className="option-label">
              {question.type === 'single' ? (
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={index}
                  checked={answers[question.id] === index}
                  onChange={() => handleAnswerChange(question.id, index)}
                  className="option-input"
                />
              ) : (
                <input
                  type="checkbox"
                  checked={(answers[question.id] || []).includes(index)}
                  onChange={(e) => handleMultipleChoiceChange(question.id, index, e.target.checked)}
                  className="option-input"
                />
              )}
              <span className="option-text">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="test-navigation">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="nav-button prev"
        >
          ← Назад
        </button>

        <div className="question-indicators">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`indicator ${index === currentQuestion ? 'active' : ''} ${answers[questions[index].id] ? 'answered' : ''}`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {currentQuestion === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="submit-button"
          >
            {submitting ? 'Отправка...' : 'Завершить тест'}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="nav-button next"
          >
            Далее →
          </button>
        )}
      </div>
    </div>
  )
}

export default TestPass
