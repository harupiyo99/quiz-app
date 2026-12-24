import './App.css'
import { EditScreen } from './components/EditScreen'
import { QuizScreen } from './components/QuizScreen'
import { ResultScreen } from './components/ResultScreen'
import { SelectScreen } from './components/SelectScreen'
import { ThemeToggle } from './components/ThemeToggle'
import { TitleScreen } from './components/TitleScreen'
import { useQuestions } from './hooks/useQuestions'
import { useQuiz } from './hooks/useQuiz'
import { useTheme } from './hooks/useTheme'

function App() {
  const { questions, saveFailed, saveQuestion, deleteQuestion, loadSamples } =
    useQuestions()
  const {
    state,
    record,
    mode,
    questionCount,
    changeMode,
    canResume,
    start,
    resume,
    suspend,
    quit,
    answer,
    next,
    resetRecord,
    openSelect,
    openEditor,
    backToTitle,
  } = useQuiz(questions)
  const { theme, toggleTheme } = useTheme()

  const renderScreen = () => {
    switch (state.screen) {
      case 'title':
        return (
          <TitleScreen
            hasQuestions={questions.length > 0}
            record={record}
            canResume={canResume}
            onStart={openSelect}
            onResume={resume}
            onEdit={openEditor}
            onResetRecord={resetRecord}
          />
        )
      case 'select':
        return (
          <SelectScreen
            registered={questions.length}
            mode={mode}
            questionCount={questionCount}
            onChangeMode={changeMode}
            onStart={start}
            onBack={backToTitle}
          />
        )
      case 'edit':
        return (
          <EditScreen
            questions={questions}
            saveFailed={saveFailed}
            onSave={saveQuestion}
            onDelete={deleteQuestion}
            onLoadSamples={loadSamples}
            onBackToTitle={backToTitle}
          />
        )
      case 'playing':
        return (
          <QuizScreen
            question={state.questions[state.index]}
            questionNumber={state.index + 1}
            total={state.questions.length}
            pendingAnswer={state.pendingAnswer}
            onAnswer={answer}
            onNext={next}
            onSuspend={suspend}
            onQuit={quit}
          />
        )
      case 'result':
        return (
          <ResultScreen
            questions={state.questions}
            answers={state.answers}
            best={record.best}
            onRetry={start}
            onBackToTitle={backToTitle}
          />
        )
    }
  }

  return (
    <>
      <header className="app-header">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>
      {renderScreen()}
    </>
  )
}

export default App
