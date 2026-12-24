import { useState } from 'react'
import { questions as sampleQuestions } from '../data/questions'
import type { Question } from '../types/quiz'
import { loadQuestions, saveQuestions } from '../utils/questionStorage'

export function useQuestions() {
  // 一度も編集していない間はサンプルを使う
  const [questions, setQuestions] = useState(
    () => loadQuestions() ?? sampleQuestions,
  )
  const [saveFailed, setSaveFailed] = useState(false)

  const update = (next: Question[]) => {
    setQuestions(next)
    setSaveFailed(!saveQuestions(next))
  }

  /** 同じ ID の問題があれば置き換え、なければ末尾に追加する */
  const saveQuestion = (question: Question) => {
    const exists = questions.some((item) => item.id === question.id)
    update(
      exists
        ? questions.map((item) => (item.id === question.id ? question : item))
        : [...questions, question],
    )
  }

  const deleteQuestion = (id: string) =>
    update(questions.filter((question) => question.id !== id))

  const loadSamples = () => update(sampleQuestions)

  return { questions, saveFailed, saveQuestion, deleteQuestion, loadSamples }
}
