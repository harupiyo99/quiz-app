export type Choice = { id: string; text: string }

type QuestionBase = { id: string; text: string; explanation: string }

export type ChoiceQuestion = QuestionBase & {
  type: 'choice'
  /** 2〜10件。編集時と読み込み時に検証する */
  choices: Choice[]
  correctChoiceId: string
}

/** min 以上 max 以下（両端を含む）の数値を正解とする */
export type NumericQuestion = QuestionBase & {
  type: 'numeric'
  min: number
  max: number
}

export type Question = ChoiceQuestion | NumericQuestion

/** 編集フォームの入力内容。種類を切り替えても両方の入力を保持する */
export type QuestionDraft = {
  type: Question['type']
  text: string
  choices: Choice[]
  /** 正解の選択肢を削除した直後など、未選択なら null */
  correctChoiceId: string | null
  min: string
  max: string
  explanation: string
}

export type ChoiceAnswer = {
  type: 'choice'
  questionId: string
  choiceId: string
}

export type NumericAnswer = {
  type: 'numeric'
  questionId: string
  value: number
}

export type Answer = ChoiceAnswer | NumericAnswer

/** 1回の出題数。5 は標準モードで、5問未満なら全件を出題する */
export type QuizMode = 5 | 10 | 15 | 30

export type QuizResult = {
  score: number
  total: number
  /** ISO 8601 形式の日時 */
  playedAt: string
}

export type QuizRecord = {
  best: QuizResult | null
  last: QuizResult | null
}

/** 出題中の進行状況。中断データとしてもこの形で保存する */
export type QuizProgress = {
  /** 出題順・選択肢順に並んだ、開始時点の問題 */
  questions: Question[]
  index: number
  answers: Answer[]
  /** 回答済みで、まだ次の問題へ進んでいないときの解答 */
  pendingAnswer: Answer | null
}

export type QuizState =
  | { screen: 'title' }
  /** 問題数の選択 */
  | { screen: 'select' }
  | { screen: 'edit' }
  | ({
      screen: 'playing'
      /** 「続きから」で再開したクイズか */
      isResumed: boolean
    } & QuizProgress)
  | { screen: 'result'; questions: Question[]; answers: Answer[] }
