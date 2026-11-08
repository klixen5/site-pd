export default function TestsPanel({
    submitTest,
    testForm,
    setTestForm,
    questionsCount,
    setCountAndResize,
    questions,
    updateQuestion,
    addOption,
    toggleMultipleCorrect,
    removeOption,
    tests,
    deleteTest
  }) {
  return (
    <div className="admin-section card">
      <h2>Новый тест</h2>
      <form onSubmit={submitTest} className="admin-form">
        <label>
          Название
          <input
            value={testForm.title}
            onChange={e => setTestForm({ ...testForm, title: e.target.value })}
            required
          />
        </label>
        <label>
          Описание
          <textarea
            value={testForm.description}
            onChange={e => setTestForm({ ...testForm, description: e.target.value })}
            rows={2}
          />
        </label>
        <label>
          Категория
          <input
            value={testForm.category}
            onChange={e => setTestForm({ ...testForm, category: e.target.value })}
          />
        </label>
        <div className="admin-row">
          <label>
            Проходной балл, %
            <input
              type="number"
              min={0}
              max={100}
              value={testForm.passingScore}
              onChange={e => setTestForm({ ...testForm, passingScore: e.target.value })}
            />
          </label>
          <label>
            Лимит времени, мин
            <input
              type="number"
              min={1}
              value={testForm.timeLimit}
              onChange={e => setTestForm({ ...testForm, timeLimit: e.target.value })}
            />
          </label>
        </div>
        <div className="admin-qbuilder">
          <div className="admin-row">
            <label>
              Количество вопросов
              <input
                type="number"
                min={1}
                max={200}
                value={questionsCount}
                onChange={e => setCountAndResize(e.target.value)}
              />
            </label>
          </div>

          <div className="admin-qbuilder-list">
            {questions.map((q, qIdx) => (
              <div className="admin-question card" key={q.id}>
                <div className="admin-question-head">
                  <div className="admin-question-title">Вопрос {qIdx + 1}</div>
                  <label className="admin-inline">
                    Тип
                    <select
                      value={q.type}
                      onChange={e => {
                        const nextType = e.target.value
                        updateQuestion(qIdx, {
                          type: nextType,
                          correctAnswer: nextType === 'multiple' ? [] : 0
                        })
                      }}
                    >
                      <option value="single">Один правильный</option>
                      <option value="multiple">Несколько правильных</option>
                    </select>
                  </label>
                </div>

                <label>
                  Текст вопроса
                  <input
                    value={q.question}
                    onChange={e => updateQuestion(qIdx, { question: e.target.value })}
                    required
                  />
                </label>

                <div className="admin-options">
                  <div className="admin-options-head">
                    <div>Варианты ответа</div>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => addOption(qIdx)}>
                      + Добавить вариант
                    </button>
                  </div>

                  {(q.options || []).map((opt, optIdx) => (
                    <div className="admin-option-row" key={optIdx}>
                      {q.type === 'single' ? (
                        <input
                          type="radio"
                          name={`q-${q.id}-correct`}
                          checked={Number(q.correctAnswer) === optIdx}
                          onChange={() => updateQuestion(qIdx, { correctAnswer: optIdx })}
                          title="Правильный ответ"
                        />
                      ) : (
                        <input
                          type="checkbox"
                          checked={Array.isArray(q.correctAnswer) && q.correctAnswer.includes(optIdx)}
                          onChange={() => toggleMultipleCorrect(qIdx, optIdx)}
                          title="Правильный ответ"
                        />
                      )}

                      <input
                        value={opt}
                        onChange={e => {
                          const next = [...(q.options || [])]
                          next[optIdx] = e.target.value
                          updateQuestion(qIdx, { options: next })
                        }}
                        placeholder={`Вариант ${optIdx + 1}`}
                      />
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => removeOption(qIdx, optIdx)}
                        disabled={(q.options || []).length <= 2}
                        title="Удалить вариант"
                      >
                        Удалить
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Сохранить тест
        </button>
      </form>

      <h3>Существующие тесты</h3>
      <ul className="admin-list">
        {tests.map(t => (
          <li key={t.id}>
            <span>
              #{t.id} — {t.title}
            </span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => deleteTest(t.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
