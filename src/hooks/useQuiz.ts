import { useReducer, useState } from 'react'
import type {
  Answer,
  Question,
  QuizMode,
  QuizProgress,
  QuizResult,
  QuizState,
} from '../types/quiz'
import { loadMode, saveMode } from '../utils/modeStorage'
import { countQuestions, resolveMode } from '../utils/quizMode'
import { calculateScore, pickBest } from '../utils/score'
import { shuffle } from '../utils/shuffle'
import { clearRecord, loadRecord, saveRecord } from '../utils/storage'
import {
  clearSuspended,
  loadSuspended,
  saveSuspended,
} from '../utils/suspendStorage'

type QuizAction =
  | { type: 'start'; questions: Question[] }
  | { type: 'resume'; progress: QuizProgress }
  | { type: 'answer'; answer: Answer }
  | { type: 'advance'; answers: Answer[] }
  | { type: 'openSelect' }
  | { type: 'openEditor' }
  | { type: 'backToTitle' }

function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return {
        screen: 'playing',
        isResumed: false,
        questions: action.questions,
        index: 0,
        answers: [],
        pendingAnswer: null,
      }
    case 'resume':
      return { screen: 'playing', isResumed: true, ...action.progress }
    case 'answer':
      // 一度解答したら変更できない
      if (state.screen !== 'playing' || state.pendingAnswer !== null) return state
      return { ...state, pendingAnswer: action.answer }
    case 'advance':
      if (state.screen !== 'playing') return state
      if (state.index + 1 >= state.questions.length) {
        return {
          screen: 'result',
          questions: state.questions,
          answers: action.answers,
        }
      }
      return {
        ...state,
        index: state.index + 1,
        answers: action.answers,
        pendingAnswer: null,
      }
    case 'openSelect':
      return { screen: 'select' }
    case 'openEditor':
      return { screen: 'edit' }
    case 'backToTitle':
      return { screen: 'title' }
  }
}

export function useQuiz(allQuestions: readonly Question[]) {
  const [state, dispatch] = useReducer(reducer, { screen: 'title' })
  const [record, setRecord] = useState(loadRecord)
  const [suspended, setSuspended] = useState(loadSuspended)
  const [selectedMode, setSelectedMode] = useState(loadMode)

  // 選択は書き換えずに毎回計算し、問題数が戻れば選んだモードに戻るようにする
  const mode = resolveMode(selectedMode, allQuestions.length)
  const questionCount = countQuestions(mode, allQuestions.length)

  const changeMode = (next: QuizMode) => {
    setSelectedMode(next)
    saveMode(next)
  }

  const start = () => {
    if (questionCount === 0) return

    const questions = shuffle(allQuestions)
      .slice(0, questionCount)
      .map((question) =>
        question.type === 'choice'
          ? { ...question, choices: shuffle(question.choices) }
          : question,
      )
    dispatch({ type: 'start', questions })
  }

  const resume = () => {
    if (suspended) dispatch({ type: 'resume', progress: suspended })
  }

  /** 別に中断してあるクイズは残し、再開したクイズの中断データだけを消す */
  const discardIfResumed = () => {
    if (state.screen !== 'playing' || !state.isResumed) return
    setSuspended(null)
    clearSuspended()
  }

  /** 進行状況を保存してタイトルへ戻る。保存できなければ false を返して留まる */
  const suspend = (): boolean => {
    if (state.screen !== 'playing') return false

    const { questions, index, answers, pendingAnswer } = state
    const progress = { questions, index, answers, pendingAnswer }
    if (!saveSuspended(progress)) return false

    setSuspended(progress)
    dispatch({ type: 'backToTitle' })
    return true
  }

  const quit = () => {
    discardIfResumed()
    dispatch({ type: 'backToTitle' })
  }

  const answer = (answer: Answer) => dispatch({ type: 'answer', answer })

  const next = () => {
    if (state.screen !== 'playing' || state.pendingAnswer === null) return

    const { questions, index, pendingAnswer } = state
    const answers = [...state.answers, pendingAnswer]

    if (index + 1 >= questions.length) {
      const last: QuizResult = {
        score: calculateScore(questions, answers),
        total: questions.length,
        playedAt: new Date().toISOString(),
      }
      const updated = { best: pickBest(record.best, last), last }
      setRecord(updated)
      saveRecord(updated)
      discardIfResumed()
    }
    dispatch({ type: 'advance', answers })
  }

  /** 削除できなければ表示も残し、false を返す */
  const resetRecord = (): boolean => {
    if (!clearRecord()) return false

    setRecord({ best: null, last: null })
    return true
  }

  const openSelect = () => dispatch({ type: 'openSelect' })

  const openEditor = () => dispatch({ type: 'openEditor' })

  const backToTitle = () => dispatch({ type: 'backToTitle' })

  return {
    state,
    record,
    mode,
    questionCount,
    changeMode,
    canResume: suspended !== null,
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
  }
}
