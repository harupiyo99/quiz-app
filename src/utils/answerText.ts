import type { Answer, ChoiceQuestion, Question } from '../types/quiz'
import { formatNumber } from './number'

/** 問題の正解を表示用の文字列にする */
export function correctText(question: Question): string {
  if (question.type === 'choice') {
    return choiceText(question, question.correctChoiceId)
  }
  const { min, max } = question
  return min === max
    ? formatNumber(min)
    : `${formatNumber(min)}〜${formatNumber(max)}`
}

/** ユーザーの解答を表示用の文字列にする */
export function answerText(question: Question, answer: Answer): string {
  if (answer.type === 'numeric') return formatNumber(answer.value)
  return question.type === 'choice'
    ? choiceText(question, answer.choiceId)
    : ''
}

function choiceText(question: ChoiceQuestion, choiceId: string): string {
  return question.choices.find((choice) => choice.id === choiceId)?.text ?? ''
}
