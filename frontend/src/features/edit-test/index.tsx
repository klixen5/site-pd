import { useState, type SubmitEvent } from 'react'
import { useNavigate, Link } from 'react-router'
import type { Draft } from '../../entities/test'
import { send } from '../../shared/api'
import { useAction } from '../../shared/ui/Async'

type Question = Draft['questions'][number]
const newQuestion = (): Question => ({
  text: '',
  type: 'single',
  options: [
    { text: '', correct: true },
    { text: '', correct: false },
  ],
})
export function EditTest({ id, initial }: { id?: string; initial?: Draft }) {
  const [questions, setQuestions] = useState(() => initial?.questions ?? [newQuestion()])
  const navigate = useNavigate()
  const { pending, error, run } = useAction()
  function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const data: Draft = {
      title: String(values.get('title')),
      category: String(values.get('category')),
      description: String(values.get('description')),
      passingScore: Number(values.get('score')),
      questions,
    }
    run(async () => {
      await send(id ? '/api/tests/' + id : '/api/tests', data, id ? 'PUT' : 'POST')
      navigate('/admin', { replace: true })
    })
  }
  return (
    <form className="editor stack" onSubmit={save}>
      <h1 className="heading">{id ? 'Редактирование теста' : 'Новый тест'}</h1>
      <fieldset className="panel stack" disabled={pending}>
        <label>
          Название теста
          <input required name="title" maxLength={200} defaultValue={initial?.title} />
        </label>
        <label>
          Категория
          <input required name="category" maxLength={200} defaultValue={initial?.category} />
        </label>
        <label>
          Описание
          <textarea
            name="description"
            rows={3}
            maxLength={2000}
            defaultValue={initial?.description}
          />
        </label>
        <label>
          Проходной балл, %
          <input
            required
            type="number"
            min={0}
            max={100}
            name="score"
            defaultValue={initial?.passingScore ?? 80}
          />
        </label>
      </fieldset>
      {questions.map((q, i) => (
        <QuestionEditor
          key={i}
          q={q}
          index={i}
          disabled={pending}
          change={(value) => setQuestions(questions.with(i, value))}
          remove={
            questions.length > 1
              ? () => setQuestions(questions.filter((_, k) => k !== i))
              : undefined
          }
        />
      ))}
      <button
        type="button"
        className="secondary"
        disabled={pending || questions.length >= 100}
        onClick={() => setQuestions([...questions, newQuestion()])}
      >
        + Добавить вопрос
      </button>
      {error}
      <div className="actions">
        <button className="action" disabled={pending}>
          {id ? 'Сохранить изменения' : 'Опубликовать'}
        </button>
        <Link className="link" to="/admin">
          Отмена
        </Link>
      </div>
    </form>
  )
}
interface QuestionProps {
  q: Question
  index: number
  change: (q: Question) => void
  remove?: () => void
  disabled: boolean
}
function QuestionEditor({ q, index, change, remove, disabled }: QuestionProps) {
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
