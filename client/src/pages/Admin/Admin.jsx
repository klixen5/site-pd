import TestsPanel from './components/TestsPanel/TestsPanel'
import DocumentsPanel from './components/DocumentsPanel/DocumentsPanel'
import TrainingsPanel from './components/TrainingsPanel/TrainingsPanel'
import { useAdmin } from './useAdmin'

import './Admin.css'

export default function Admin() {
  const {
    tab,
    setTab,
    message,
    error,
    tests,
    documents,
    trainings,
    testForm,
    setTestForm,
    questionsCount,
    questions,
    docForm,
    setDocForm,
    trainForm,
    setTrainForm,
    setCountAndResize,
    updateQuestion,
    addOption,
    removeOption,
    toggleMultipleCorrect,
    submitTest,
    deleteTest,
    submitDoc,
    deleteDoc,
    submitTrain,
    deleteTrain
  } = useAdmin()

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Панель администратора</h1>
        <p>Тесты, документы и обучение</p>
      </div>

      {message && <div className="admin-flash ok">{message}</div>}
      {error && <div className="admin-flash err">{error}</div>}

      <div className="admin-tabs">
        <button type="button" className={tab === 'tests' ? 'active' : ''} onClick={() => setTab('tests')}>
          Тесты
        </button>
        <button type="button" className={tab === 'docs' ? 'active' : ''} onClick={() => setTab('docs')}>
          Документы
        </button>
        <button type="button" className={tab === 'train' ? 'active' : ''} onClick={() => setTab('train')}>
          Обучение
        </button>
      </div>

      {tab === 'tests' && (
        <TestsPanel
          submitTest={submitTest}
          testForm={testForm}
          setTestForm={setTestForm}
          questionsCount={questionsCount}
          setCountAndResize={setCountAndResize}
          questions={questions}
          updateQuestion={updateQuestion}
          addOption={addOption}
          toggleMultipleCorrect={toggleMultipleCorrect}
          removeOption={removeOption}
          tests={tests}
          deleteTest={deleteTest}
        />
      )}

      {tab === 'docs' && (
        <DocumentsPanel
          submitDoc={submitDoc}
          docForm={docForm}
          setDocForm={setDocForm}
          documents={documents}
          deleteDoc={deleteDoc}
        />
      )}

      {tab === 'train' && (
        <TrainingsPanel
          submitTrain={submitTrain}
          trainForm={trainForm}
          setTrainForm={setTrainForm}
          trainings={trainings}
          deleteTrain={deleteTrain}
        />
      )}
    </div>
  )
}
