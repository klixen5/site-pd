import type { Question } from '../model/useEditor'

interface QuestionProps {
  q: Question
  index: number
  change: (q: Question) => void
  remove?: () => void
  disabled: boolean
}
export function QuestionEditor({ q, index, change, remove, disabled }: QuestionProps) {
  const single = q.type === 'single'
  return (
    <fieldset className="stack panel" disabled={disabled}>
      <div className="row">
        <h2 className="subheading">Вопрос {index + 1}</h2>
        {remove && (
          <button type="button" className="link failure" onClick={remove}>
            Удалить вопрос
          </button>
        )}
      </div>
      <label>
        Текст вопроса
        <textarea
          required
          maxLength={2000}
          value={q.text}
          onChange={(e) => change({ ...q, text: e.target.value })}
        />
      </label>
      <label>
        Тип ответа
        <select
          value={q.type}
          onChange={(e) =>
            change({
              ...q,
              type: e.target.value === 'single' ? 'single' : 'multiple',
              options: q.options.map((o, i) => ({ ...o, correct: i === 0 })),
            })
          }
        >
          <option value="single">Один вариант</option>
          <option value="multiple">Несколько вариантов</option>
        </select>
      </label>
      <p className="muted">Отметьте правильные варианты слева.</p>
      {q.options.map((option, i) => (
        <div className="answer-edit" key={i}>
          <input
            type={single ? 'radio' : 'checkbox'}
            name={'correct' + index}
            aria-label={'Правильный вариант ' + (i + 1)}
            checked={option.correct}
            onChange={() =>
              change({
                ...q,
                options: q.options.map((o, k) => ({
                  ...o,
                  correct: single ? i === k : i === k ? !o.correct : o.correct,
                })),
              })
            }
          />
          <input
            required
            maxLength={1000}
            aria-label={'Вариант ' + (i + 1)}
            placeholder={'Вариант ответа ' + (i + 1)}
            value={option.text}
            onChange={(e) =>
              change({ ...q, options: q.options.with(i, { ...option, text: e.target.value }) })
            }
          />
          <button
            className="plain"
            type="button"
            aria-label="Удалить вариант"
            disabled={q.options.length <= 2}
            onClick={() => change({ ...q, options: q.options.filter((_, k) => i !== k) })}
          >
            ×
          </button>
        </div>
      ))}
      <button
        className="link"
        type="button"
        disabled={q.options.length >= 20}
        onClick={() => change({ ...q, options: [...q.options, { text: '', correct: false }] })}
      >
        + Добавить вариант
      </button>
    </fieldset>
  )
}
