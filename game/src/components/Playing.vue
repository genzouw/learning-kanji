<template>
  <div>
    <div class="row">
      <div class="col-auto">
        <h2>[だい{{ currentQuestionIndex + 1 }}もん]</h2>
      </div>
      <div class="col-auto">
        <button
          class="btn btn-sm btn-primary"
          v-bind:class="{
            'btn-primary': this.enableSpeak,
            'btn-secondary': !this.enableSpeak
          }"
          @click.prevent="clickSpeakToggle"
        >
          {{ this.enableSpeak ? '○' : '✕' }} よみあげ{{
            this.enableSpeak ? 'あり' : 'なし'
          }}
        </button>
      </div>
    </div>

    <div class="row justify-content-center">
      <div class="col-sm-10 cont main-container bg-secondary text-dark">
        <div style="display: flex;">
          <span v-html="questionData.question" style="font-size: 200%;"></span>
          <a
            href="javascript:void(0)"
            style="font-size: 200%; "
            v-show="this.enableSpeak"
            @click="speakQuestionIfEnabled"
            title="もんだいを、もういちどきく"
          >
            👂
          </a>
        </div>
        <div class="row">
          <div
            class="col-sm-12"
            v-for="c in questionData.choices"
            v-bind:key="c"
          >
            <label
              class="option"
              v-bind:class="{
                correct: !thinking && c === questionData.answer,
                choiced: !thinking && c === choice
              }"
              @click="clickAnswer(c)"
            >
              <span>{{ c }}</span>
            </label>
          </div>
        </div>
        <div class="row justify-content-center">
          <div class="col-sm-12">
            <button
              class="btn btn-lg btn-primary btn-block"
              v-bind:disabled="thinking"
              @click.prevent="clickNext"
            >
              次へ
            </button>
          </div>
        </div>
      </div>
    </div>
    <audio id="right-sound" preload>
      <source src="@/assets/right.mp3" type="audio/mp3" />
    </audio>
    <audio id="wrong-sound" preload>
      <source src="@/assets/wrong.mp3" type="audio/mp3" />
    </audio>
  </div>
</template>

<script>
import _ from 'underscore'
import { questions, normalizeCountOfQuestions } from '@/questions'

export default {
  data () {
    return {
      currentQuestionIndex: 0,
      score: 0,
      countOfQuestions: 0,
      questionData: {
        question: '',
        choices: [],
        answer: ''
      },
      choice: null,
      thinking: false,
      questionList: [],
      speak: new SpeechSynthesisUtterance(),
      enableSpeak: true
    }
  },
  mounted () {
    this.speak.rate = 0.75
    this.speak.pitch = 1
    this.speak.lang = 'ja-JP'

    // URL を直接書き換えると、入力欄の検証を通らない値が渡る
    const countOfQuestions = normalizeCountOfQuestions(
      this.$route.params.countOfQuestions
    )
    if (countOfQuestions === null) {
      this.$router.replace('/')
      return
    }
    this.countOfQuestions = countOfQuestions
    this.enableSpeak = this.$route.params.enableSpeak
    this.questionList = _.shuffle(questions)
    this.loadQuestion()
  },
  methods: {
    clickStart () {
      console.log(this.$route.params)
      this.clickNext()
    },
    clickAnswer (c) {
      // すでに合否が表示されたあとは、次の問題へ進む
      if (!this.thinking) {
        this.clickNext()
        return
      }

      this.choice = c

      this.thinking = false

      speechSynthesis.cancel(this.speak)

      // 正解したら
      if (this.questionData.answer === this.choice) {
        this.score++

        let rightSound = document.getElementById('right-sound')
        rightSound.play()
      } else {
        let wrongSound = document.getElementById('wrong-sound')
        wrongSound.play()
      }
    },
    clickNext () {
      this.currentQuestionIndex++

      if (this.currentQuestionIndex < this.countOfQuestions) {
        this.loadQuestion()
      } else {
        this.$router.push(`/gameSet/${this.countOfQuestions}/${this.score}`)
      }
    },
    loadQuestion () {
      this.questionData = this.questionList[this.currentQuestionIndex]
      let dummies = _.shuffle(
        _.filter(
          _.map(this.questionList, (v, k) => {
            return v.answer
          }),
          v => {
            return v !== this.questionData.answer
          }
        )
      )
      this.questionData.choices = [
        this.questionData.answer,
        dummies[0],
        dummies[1],
        dummies[2]
      ]
      this.questionData.choices = _.shuffle(this.questionData.choices)
      this.thinking = true
      this.choice = null

      this.speakQuestionIfEnabled()
    },
    clickSpeakToggle () {
      this.enableSpeak = !this.enableSpeak

      this.speakQuestionIfEnabled()
    },
    speakQuestionIfEnabled () {
      this.speak.text = this.questionData.question
      if (this.enableSpeak) {
        speechSynthesis.cancel(this.speak)
        speechSynthesis.speak(this.speak)
      }
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#navbarSupportedContent h1 {
  font-size: 100%;
}

.quiz-start-page {
  text-align: center;
  /* background: linear-gradient(to bottom right, #f7ff9194, #f7ff91b8); */
}

.option {
  width: 95%;
  padding: 10px 0 10px 40%;
  background: #e2e2e2;
  margin: 5px 0 5px 10px;
  color: #000000;
  border-radius: 20px;
  margin-bottom: 0.25em;
  vertical-align: middle;
  font-size: 150%;
}

.choiced {
  background-color: pink;
}

.choiced:after {
  content: ' ×';
  color: red;
  font-weight: bold;
}

.correct {
  background-color: lightblue;
  color: darkblue;
}

.correct.choiced {
  background-color: lightgreen;
}

.correct.choiced:after {
  content: ' ○';
  color: blue;
  font-weight: bold;
}
</style>
