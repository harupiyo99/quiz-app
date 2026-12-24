type Props = {
  min: string
  max: string
  onChange: (min: string, max: string) => void
}

export function NumericFields({ min, max, onChange }: Props) {
  return (
    <fieldset>
      <legend>正解の範囲（両端を含む）</legend>
      <div className="range-fields">
        <label className="field">
          最小値
          <input
            type="text"
            autoComplete="off"
            value={min}
            onChange={(event) => onChange(event.target.value, max)}
          />
        </label>
        <label className="field">
          最大値
          <input
            type="text"
            autoComplete="off"
            value={max}
            onChange={(event) => onChange(min, event.target.value)}
          />
        </label>
      </div>
      <p>1つの値だけを正解にするには、両方に同じ値を入力します</p>
    </fieldset>
  )
}
