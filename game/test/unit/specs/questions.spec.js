import { questions, buildChoices } from '@/questions'

// 並べ替えないことで、候補の先頭 3 件が誤答になるように固定する
const keepOrder = list => list.slice()

const hiQuestions = questions.filter(v => v.question === 'ひ')

describe('buildChoices', () => {
  it('「ひ」の問題は「火」と「日」の 2 つある', () => {
    expect(hiQuestions.map(v => v.answer)).toEqual(['火', '日'])
  })

  hiQuestions.forEach(target => {
    it(`正解が「${target.answer}」のとき、もう一方の「ひ」の漢字を選ばない`, () => {
      const others = questions.filter(v => v.question !== 'ひ')
      // もう一方の「ひ」の漢字を先頭に置き、除外しなければ必ず選ばれる並びにする
      const list = [...hiQuestions, ...others]

      expect(buildChoices(target, list, keepOrder)).toEqual([
        target.answer,
        ...others.slice(0, 3).map(v => v.answer)
      ])
    })
  })

  // [問題の読み, 正解, 同じ読みを持つため誤答に出してはいけない漢字]
  const otherReadingCases = [
    ['ひと', '人', '一'],
    ['こ', '子', '木'],
    ['た', '田', '手'],
    ['め', '目', '女'],
    ['あめ', '雨', '天'],
    ['さん', '三', '山'],
    ['じゅう', '十', '中'],
    ['ゆう', '夕', '右'],
    ['せん', '千', '川'],
    ['せん', '千', '先'],
    ['じ', '字', '耳']
  ]

  otherReadingCases.forEach(([reading, answer, excluded]) => {
    it(`「${reading}」の問題で、誤答に「${excluded}」を選ばない`, () => {
      const target = questions.find(v => v.answer === answer)
      const first = questions.find(v => v.answer === excluded)
      // 除外しなければ必ず選ばれるように、候補の先頭へ置く
      const list = [first].concat(questions.filter(v => v !== first))

      expect(target.question).toBe(reading)
      expect(buildChoices(target, list, keepOrder)).not.toContain(excluded)
    })
  })
})
