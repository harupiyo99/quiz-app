import type { Question, QuestionDraft } from '../types/quiz'
import { createId } from './createId'
import { formatNumber, parseNumber } from './number'

export const MIN_CHOICES = 2
export const MAX_CHOICES = 10
const DEFAULT_CHOICE_COUNT = 4

/** 問題点のメッセージを返す。空配列なら登録できる */
export function validateDraft(draft: QuestionDraft): string[] {
  const errors = draft.text.trim() === '' ? ['問題文を入力してください'] : []
  return errors.concat(
    draft.type === 'choice' ? validateChoices(draft) : validateRange(draft),
  )
}

function validateChoices(draft: QuestionDraft): string[] {
  const errors: string[] = []
  const texts = draft.choices.map((choice) => choice.text.trim())

  if (texts.length < MIN_CHOICES || texts.length > MAX_CHOICES) {
    errors.push(`選択肢は${MIN_CHOICES}〜${MAX_CHOICES}個にしてください`)
  }
  if (texts.includes('')) {
    errors.push('空の選択肢を入力するか、削除してください')
  } else if (new Set(texts).size < texts.length) {
    errors.push('同じ内容の選択肢があります')
  }
  if (!draft.choices.some((choice) => choice.id === draft.correctChoiceId)) {
    errors.push('正解を選んでください')
  }
  return errors
}

function validateRange(draft: QuestionDraft): string[] {
  const min = parseNumber(draft.min)
  const max = parseNumber(draft.max)
  const errors: string[] = []

  if (!min.ok) errors.push(`最小値: ${min.error}`)
  if (!max.ok) errors.push(`最大値: ${max.error}`)
  if (min.ok && max.ok && min.value > max.value) {
    errors.push('最小値は最大値以下にしてください')
  }
  return errors
}

/** 検証済みの下書きを問題に変換する。変換できない内容なら null */
export function draftToQuestion(
  draft: QuestionDraft,
  id: string,
): Question | null {
  const base = {
    id,
    text: draft.text.trim(),
    explanation: draft.explanation.trim(),
  }

  if (draft.type === 'numeric') {
    const min = parseNumber(draft.min)
    const max = parseNumber(draft.max)
    return min.ok && max.ok
      ? { ...base, type: 'numeric', min: min.value, max: max.value }
      : null
  }

  if (draft.correctChoiceId === null) return null
  return {
    ...base,
    type: 'choice',
    choices: draft.choices.map((choice) => ({
      ...choice,
      text: choice.text.trim(),
    })),
    correctChoiceId: draft.correctChoiceId,
  }
}

export function createEmptyDraft(): QuestionDraft {
  return {
    type: 'choice',
    text: '',
    explanation: '',
    choices: Array.from({ length: DEFAULT_CHOICE_COUNT }, () => ({
      id: createId('c'),
      text: '',
    })),
    correctChoiceId: null,
    min: '',
    max: '',
  }
}

export function questionToDraft(question: Question): QuestionDraft {
  const base = {
    ...createEmptyDraft(),
    text: question.text,
    explanation: question.explanation,
  }
  return question.type === 'choice'
    ? {
        ...base,
        type: 'choice',
        choices: question.choices,
        correctChoiceId: question.correctChoiceId,
      }
    : {
        ...base,
        type: 'numeric',
        min: formatNumber(question.min),
        max: formatNumber(question.max),
      }
}
