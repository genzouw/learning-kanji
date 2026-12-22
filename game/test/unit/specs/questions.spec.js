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
})
