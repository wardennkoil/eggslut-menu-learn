<template>
  <div class="quiz-results">
    <div class="results-score" :class="scoreClass">
      <span class="score-number">{{ correctCount }}</span>
      <span class="score-divider">/</span>
      <span class="score-total">{{ totalQuestions }}</span>
    </div>
    <p class="score-pct">{{ pct }}%</p>
    <p class="score-message">{{ message }}</p>

    <div class="results-review">
      <h3>Review</h3>
      <div
        v-for="(q, i) in questions"
        :key="q.id"
        class="review-item"
        :class="{ 'review-correct': isCorrect(q), 'review-wrong': !isCorrect(q) }"
      >
        <span class="review-number">{{ i + 1 }}.</span>
        <div class="review-content">
          <p class="review-prompt">{{ q.prompt }}</p>
          <p v-if="q.context" class="review-context">{{ q.context }}</p>
          <p class="review-answer">
            Your answer: <strong>{{ getUserAnswerText(q) }}</strong>
          </p>
          <p v-if="!isCorrect(q)" class="review-correct-answer">
            Correct: <strong>{{ getCorrectAnswerText(q) }}</strong>
          </p>
          <p v-if="q.feedbackNote" class="review-note">{{ q.feedbackNote }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { QuizQuestion } from '@/types/menu'

const props = defineProps<{
  totalQuestions: number
  correctCount: number
  questions: QuizQuestion[]
  answers: Record<string, string[]>
}>()

const pct = computed(() =>
  Math.round((props.correctCount / props.totalQuestions) * 100)
)

const scoreClass = computed(() => {
  if (pct.value >= 80) return 'score-great'
  if (pct.value >= 60) return 'score-ok'
  return 'score-low'
})

const message = computed(() => {
  if (pct.value >= 90) return 'You know this menu!'
  if (pct.value >= 70) return 'Good job, keep studying!'
  if (pct.value >= 50) return 'Getting there. Try the flashcards!'
  return 'Time to hit the study cards.'
})

function isCorrect(q: QuizQuestion): boolean {
  const userAnswer = props.answers[q.id]
  if (!userAnswer) return false
  const sorted1 = [...userAnswer].sort()
  const sorted2 = [...q.correctOptionIds].sort()
  return sorted1.length === sorted2.length && sorted1.every((v, i) => v === sorted2[i])
}

function getUserAnswerText(q: QuizQuestion): string {
  const userIds = props.answers[q.id] || []
  return q.options
    .filter(o => userIds.includes(o.id))
    .map(o => o.text)
    .join(', ') || 'No answer'
}

function getCorrectAnswerText(q: QuizQuestion): string {
  return q.options
    .filter(o => q.correctOptionIds.includes(o.id))
    .map(o => o.text)
    .join(', ')
}
</script>

<style scoped>
.quiz-results {
  width: 100%;
  max-width: 600px;
  text-align: center;
}

.results-score {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
  margin-bottom: 4px;
}

.score-number {
  font-size: 64px;
  font-weight: 700;
}

.score-divider {
  font-size: 40px;
  color: var(--color-text-secondary);
}

.score-total {
  font-size: 40px;
  color: var(--color-text-secondary);
}

.score-great .score-number { color: var(--color-success); }
.score-ok .score-number { color: var(--color-brand-yellow); }
.score-low .score-number { color: var(--color-error); }

.score-pct {
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.score-message {
  font-size: 16px;
  margin-bottom: 32px;
}

.results-review {
  text-align: left;
}

.results-review h3 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
}

.review-item {
  display: flex;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--radius);
  margin-bottom: 6px;
}

.review-correct { background: #f0fdf4; }
.review-wrong { background: #fef2f2; }

.review-number {
  font-weight: 700;
  color: var(--color-text-secondary);
  min-width: 24px;
}

.review-content {
  flex: 1;
}

.review-prompt {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 2px;
}

.review-answer {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.review-correct-answer {
  font-size: 13px;
  color: var(--color-success);
}

.review-context {
  font-size: 12px;
  color: var(--color-text-secondary);
  font-style: italic;
  margin-bottom: 2px;
}

.review-note {
  font-size: 12px;
  color: var(--color-text-secondary);
  font-style: italic;
  margin-top: 2px;
}
</style>
