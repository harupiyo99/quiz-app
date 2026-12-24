import type { Question } from '../types/quiz'

// 表示時にシャッフルするため、正解は位置ではなく ID で指定する
export const questions: Question[] = [
  {
    type: 'choice',
    id: 'geography-1',
    text: '日本で一番面積が大きい都道府県は？',
    choices: [
      { id: 'hokkaido', text: '北海道' },
      { id: 'iwate', text: '岩手県' },
      { id: 'fukushima', text: '福島県' },
      { id: 'nagano', text: '長野県' },
    ],
    correctChoiceId: 'hokkaido',
    explanation: '1位は北海道で、2位の岩手県の5倍以上の面積があります。',
  },
  {
    type: 'choice',
    id: 'science-1',
    text: '水の化学式は？',
    choices: [
      { id: 'h2o', text: 'H₂O' },
      { id: 'co2', text: 'CO₂' },
      { id: 'o2', text: 'O₂' },
      { id: 'nacl', text: 'NaCl' },
    ],
    correctChoiceId: 'h2o',
    explanation: '水の分子は、水素原子2個と酸素原子1個からできています。',
  },
  {
    type: 'choice',
    id: 'history-1',
    text: '江戸幕府を開いた人物は？',
    choices: [
      { id: 'ieyasu', text: '徳川家康' },
      { id: 'hideyoshi', text: '豊臣秀吉' },
      { id: 'nobunaga', text: '織田信長' },
      { id: 'takauji', text: '足利尊氏' },
    ],
    correctChoiceId: 'ieyasu',
    explanation: '徳川家康は1603年に征夷大将軍となり、江戸幕府を開きました。',
  },
  {
    type: 'choice',
    id: 'astronomy-1',
    text: '太陽系で最も大きい惑星は？',
    choices: [
      { id: 'jupiter', text: '木星' },
      { id: 'saturn', text: '土星' },
      { id: 'earth', text: '地球' },
      { id: 'neptune', text: '海王星' },
    ],
    correctChoiceId: 'jupiter',
    explanation: '木星の直径は地球の約11倍で、太陽系の惑星の中で最大です。',
  },
  {
    type: 'choice',
    id: 'it-1',
    text: 'Webページの構造を記述する言語は？',
    choices: [
      { id: 'html', text: 'HTML' },
      { id: 'css', text: 'CSS' },
      { id: 'sql', text: 'SQL' },
      { id: 'python', text: 'Python' },
    ],
    correctChoiceId: 'html',
    explanation: 'HTML は構造を、CSS は見た目を記述する言語です。',
  },
]
