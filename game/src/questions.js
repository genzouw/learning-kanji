export const questions = [
  {
    question: 'いぬ',
    answer: '犬'
  },
  {
    question: 'いち',
    answer: '一',
    otherReadings: ['ひと']
  },
  {
    question: 'に',
    answer: '二'
  },
  {
    question: 'さん',
    answer: '三'
  },
  {
    question: 'よん',
    answer: '四'
  },
  {
    question: 'ご',
    answer: '五'
  },
  {
    question: 'きゅう',
    answer: '九'
  },
  {
    question: 'はち',
    answer: '八'
  },
  {
    question: 'なな',
    answer: '七'
  },
  {
    question: 'じゅう',
    answer: '十'
  },
  {
    question: 'ひと',
    answer: '人'
  },
  {
    question: 'はいる',
    answer: '入る'
  },
  {
    question: 'ちから',
    answer: '力'
  },
  {
    question: 'した',
    answer: '下'
  },
  {
    question: 'くち',
    answer: '口'
  },
  {
    question: 'やま',
    answer: '山',
    otherReadings: ['さん']
  },
  {
    question: 'こ',
    answer: '子'
  },
  {
    question: 'おんな',
    answer: '女',
    otherReadings: ['め']
  },
  {
    question: 'ちいさい',
    answer: '小さい'
  },
  {
    question: 'うえ',
    answer: '上'
  },
  {
    question: 'ゆう',
    answer: '夕'
  },
  {
    question: 'せん',
    answer: '千'
  },
  {
    question: 'かわ',
    answer: '川',
    otherReadings: ['せん']
  },
  {
    question: 'おおきい',
    answer: '大きい'
  },
  {
    question: 'つち',
    answer: '土'
  },
  {
    question: 'えん',
    answer: '円'
  },
  {
    question: 'おう',
    answer: '王'
  },
  {
    question: 'ひ',
    answer: '火'
  },
  {
    question: 'つき',
    answer: '月'
  },
  {
    question: 'て',
    answer: '手',
    otherReadings: ['た']
  },
  {
    question: 'みず',
    answer: '水'
  },
  {
    question: 'なか',
    answer: '中',
    otherReadings: ['じゅう']
  },
  {
    question: 'てん',
    answer: '天',
    otherReadings: ['あめ']
  },
  {
    question: 'ひ',
    answer: '日'
  },
  {
    question: 'ぶん',
    answer: '文'
  },
  {
    question: 'き',
    answer: '木',
    otherReadings: ['こ']
  },
  {
    question: 'ろく',
    answer: '六'
  },
  {
    question: 'みぎ',
    answer: '右',
    otherReadings: ['ゆう']
  },
  {
    question: 'たま',
    answer: '玉'
  },
  {
    question: 'ひだり',
    answer: '左'
  },
  {
    question: 'でる',
    answer: '出る'
  },
  {
    question: 'ただしい',
    answer: '正しい'
  },
  {
    question: 'いきる',
    answer: '生きる'
  },
  {
    question: 'いし',
    answer: '石'
  },
  {
    question: 'た',
    answer: '田'
  },
  {
    question: 'しろ',
    answer: '白'
  },
  {
    question: 'ほん',
    answer: '本'
  },
  {
    question: 'め',
    answer: '目'
  },
  {
    question: 'たつ',
    answer: '立つ'
  },
  {
    question: 'きもち',
    answer: '気もち'
  },
  {
    question: 'やすみ',
    answer: '休み'
  },
  {
    question: 'いと',
    answer: '糸'
  },
  {
    question: 'じ',
    answer: '字'
  },
  {
    question: 'みみ',
    answer: '耳',
    otherReadings: ['じ']
  },
  {
    question: 'さき',
    answer: '先',
    otherReadings: ['せん']
  },
  {
    question: 'はやい',
    answer: '早い'
  },
  {
    question: 'たけ',
    answer: '竹'
  },
  {
    question: 'むし',
    answer: '虫'
  },
  {
    question: 'とし',
    answer: '年'
  },
  {
    question: 'ひゃく',
    answer: '百'
  },
  {
    question: 'な',
    answer: '名'
  },
  {
    question: 'はな',
    answer: '花'
  },
  {
    question: 'かい',
    answer: '貝'
  },
  {
    question: 'みる',
    answer: '見る'
  },
  {
    question: 'くるま',
    answer: '車'
  },
  {
    question: 'あか',
    answer: '赤'
  },
  {
    question: 'あし',
    answer: '足'
  },
  {
    question: 'むら',
    answer: '村'
  },
  {
    question: 'おとこ',
    answer: '男'
  },
  {
    question: 'まち',
    answer: '町'
  },
  {
    question: 'あめ',
    answer: '雨'
  },
  {
    question: 'がく',
    answer: '学'
  },
  {
    question: 'きん',
    answer: '金'
  },
  {
    question: 'そら',
    answer: '空'
  },
  {
    question: 'あお',
    answer: '青'
  },
  {
    question: 'はやし',
    answer: '林'
  },
  {
    question: 'おと',
    answer: '音'
  },
  {
    question: 'くさ',
    answer: '草'
  },
  {
    question: 'がっこう',
    answer: '学校'
  },
  {
    question: 'もり',
    answer: '森'
  }
]

// 出題数の指定を 1〜出題データの件数に収める。整数でない指定は null を返す
export function normalizeCountOfQuestions (value) {
  const count = Number(value)
  if (!Number.isInteger(count)) {
    return null
  }
  return Math.min(Math.max(count, 1), questions.length)
}

// 誤答に問題文の読みを持つ漢字が並ぶと、読みとしては正しい選択肢が不正解になるため除く。
// otherReadings には、常用漢字表の音訓のうち、ほかの問題の question と重なるものを持たせる
export function buildChoices (target, questionList, shuffle) {
  const dummies = questionList
    .filter(
      v =>
        v.question !== target.question &&
        v.answer !== target.answer &&
        !(v.otherReadings || []).includes(target.question)
    )
    .map(v => v.answer)

  return shuffle([target.answer].concat(shuffle(dummies).slice(0, 3)))
}
