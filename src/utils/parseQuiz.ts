import type { Answer, Choice, Question } from '../types/quiz'
import { MAX_CHOICES, MIN_CHOICES } from './validateQuestion'

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 配列の全要素を変換する。配列でないか、一つでも不正なら null */
export function parseAll<T>(
  value: unknown,
  parse: (item: unknown) => T | null,
): T[] | null {
  if (!Array.isArray(value)) return null

  const items: unknown[] = value
  const result: T[] = []
  for (const item of items) {
    const parsed = parse(item)
    if (parsed === null) return null
    result.push(parsed)
  }
  return result
}

function parseChoice(value: unknown): Choice | null {
  if (!isRecord(value)) return null

  const { id, text } = value
  return typeof id === 'string' && typeof text === 'string'
    ? { id, text }
    : null
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

/** type を持たない古いデータは、選択式とみなす */
function typeOf(value: Record<string, unknown>): unknown {
  return value.type === undefined ? 'choice' : value.type
}

export function parseQuestion(value: unknown): Question | null {
  if (!isRecord(value)) return null

  const { id, text, explanation } = value
  if (
    typeof id !== 'string' ||
    typeof text !== 'string' ||
    typeof explanation !== 'string'
  ) {
    return null
  }

  if (typeOf(value) === 'choice') {
    const { correctChoiceId } = value
    const choices = parseAll(value.choices, parseChoice)
    if (
      choices === null ||
      choices.length < MIN_CHOICES ||
      choices.length > MAX_CHOICES ||
      new Set(choices.map((choice) => choice.id)).size < choices.length ||
      typeof correctChoiceId !== 'string' ||
      !choices.some((choice) => choice.id === correctChoiceId)
    ) {
      return null
    }
    return { type: 'choice', id, text, explanation, choices, correctChoiceId }
  }

  if (value.type === 'numeric') {
    const { min, max } = value
    return isFiniteNumber(min) && isFiniteNumber(max) && min <= max
      ? { type: 'numeric', id, text, explanation, min, max }
      : null
  }
  return null
}

export function parseAnswer(value: unknown): Answer | null {
  if (!isRecord(value) || typeof value.questionId !== 'string') return null

  const { questionId } = value
  if (typeOf(value) === 'choice' && typeof value.choiceId === 'string') {
    return { type: 'choice', questionId, choiceId: value.choiceId }
  }
  if (value.type === 'numeric' && isFiniteNumber(value.value)) {
    return { type: 'numeric', questionId, value: value.value }
  }
  return null
}
