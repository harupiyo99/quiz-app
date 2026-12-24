/** 倍精度の小数が元の10進表記を正確に保てる桁数 */
const MAX_DIGITS = 15

export type ParsedNumber =
  | { ok: true; value: number }
  | { ok: false; error: string }

/**
 * 整数か小数の文字列を数値にする。全角数字も受け付ける。
 * 分数・指数・16進数・桁区切り・NaN・Infinity は受け付けない
 */
export function parseNumber(input: string): ParsedNumber {
  // NFKC で変換されないマイナス記号と、日本語入力の長音も - とみなす
  const text = input.normalize('NFKC').trim().replace(/^[−ー]/, '-')

  if (text === '') return { ok: false, error: '数値を入力してください' }
  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(text)) {
    return {
      ok: false,
      error: '整数か小数で入力してください（例: 12、-3.5）',
    }
  }
  if (text.replace(/\D/g, '').length > MAX_DIGITS) {
    return { ok: false, error: `数字は合計${MAX_DIGITS}桁までにしてください` }
  }
  // + 0 は -0 を 0 にそろえるため
  return { ok: true, value: Number(text) + 0 }
}

const formatter = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  maximumFractionDigits: 20,
})

/** 1e-7 のような指数表記にせず、parseNumber で読み戻せる形にする */
export function formatNumber(value: number): string {
  return formatter.format(value)
}
