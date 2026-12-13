import { Link } from 'react-router'
import type { Draft } from '@/entities/test'
import { useEditor } from '../model/useEditor'
import { QuestionEditor } from './QuestionEditor'

export function EditTest({ id, initial }: { id?: string; initial?: Draft }) {
  const { questions, setQuestions, pending, error, save, newQuestion } = useEditor(id, initial)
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
