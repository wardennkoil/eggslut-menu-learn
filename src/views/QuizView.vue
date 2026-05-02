<template>
  <div class="container quiz-page">
    <!-- Setup Screen -->
    <template v-if="!started">
      <h1 class="page-title">Quiz</h1>
      <p class="setup-subtitle">Test your menu knowledge</p>

      <div class="count-selector">
        <h3>How many questions?</h3>
        <div class="count-options">
          <button
            v-for="opt in countOptions"
            :key="String(opt.value)"
            class="btn btn-outline"
            :class="{ active: selectedCount === opt.value }"
            @click="selectedCount = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <button class="btn btn-primary btn-lg" @click="startQuiz(selectedCount)">
        Start Quiz
      </button>
    </template>

    <!-- Playing -->
    <template v-else-if="!isComplete">
      <h1 class="page-title">Quiz</h1>

      <!-- Fixed mode: progress bar -->
      <ProgressBar
        v-if="mode === 'fixed' && progress.total"
        :current="progress.current"
        :total="progress.total"
      />

      <!-- Unlimited mode: running stats -->
      <div v-else class="unlimited-stats">
        <span class="stat">Question {{ progress.current }}</span>
        <span class="stat-divider">|</span>
        <span class="stat">{{ correctCount }}/{{ totalAnswered }} correct ({{ runningAccuracy }}%)</span>
      </div>

      <div class="question-area">
        <QuizQuestionComp
          :key="currentQuestion.id"
          :question="currentQuestion"
          :answered="showingFeedback"
          :selected-ids="answers[currentQuestion.id] || []"
          @answer="answer"
        />
      </div>

      <div class="feedback-actions">
        <button
          v-if="showingFeedback"
          class="btn btn-primary"
          @click="next"
        >
          {{ mode === 'fixed' && currentIndex >= questions.length - 1 ? 'See Results' : 'Next Question' }}
        </button>
        <button
          v-if="mode === 'unlimited'"
          class="btn btn-outline end-quiz-btn"
          @click="endQuiz"
        >
          End Quiz
        </button>
      </div>
    </template>

    <!-- Results -->
    <template v-else>
      <QuizResults
        :total-questions="totalAnswered"
        :correct-count="correctCount"
        :questions="answeredQuestions"
        :answers="answers"
      />
      <div class="results-actions">
        <button class="btn btn-primary" @click="reset">Try Again</button>
        <router-link to="/flashcards" class="btn btn-outline">Study Flashcards</router-link>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { QuizCountOption } from '@/types/menu'
import { dishes } from '@/data/dishes'
import { beverages } from '@/data/beverages'
import { useQuiz } from '@/composables/useQuiz'
import ProgressBar from '@/components/ProgressBar.vue'
import QuizQuestionComp from '@/components/QuizQuestion.vue'
import QuizResults from '@/components/QuizResults.vue'

const countOptions: { label: string; value: QuizCountOption }[] = [
  { label: '10', value: 10 },
  { label: '15', value: 15 },
  { label: '25', value: 25 },
  { label: '50', value: 50 },
  { label: 'Unlimited', value: 'unlimited' },
]

const selectedCount = ref<QuizCountOption>(15)

const {
  questions,
  currentQuestion,
  currentIndex,
  answers,
  showingFeedback,
  isComplete,
  progress,
  correctCount,
  runningAccuracy,
  totalAnswered,
  mode,
  started,
  answer,
  next,
  startQuiz,
  endQuiz,
  reset,
} = useQuiz(dishes, beverages)

const answeredQuestions = computed(() =>
  questions.value.slice(0, totalAnswered.value)
)
</script>

<style scoped>
.quiz-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
  align-self: flex-start;
}

.setup-subtitle {
  font-size: 16px;
  color: var(--color-text-secondary);
  margin-bottom: 32px;
  align-self: flex-start;
}

.count-selector {
  margin-bottom: 32px;
  width: 100%;
  max-width: 500px;
}

.count-selector h3 {
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  margin-bottom: 12px;
}

.count-options {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-lg {
  padding: 14px 32px;
  font-size: 16px;
}

.unlimited-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  background: var(--color-card-bg);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  margin-bottom: 8px;
  width: 100%;
  max-width: 600px;
}

.stat {
  font-size: 14px;
  font-weight: 600;
}

.stat-divider {
  color: var(--color-border);
}

.question-area {
  margin: 24px 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.feedback-actions {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  align-items: center;
}

.end-quiz-btn {
  font-size: 13px;
}

.results-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
  margin-bottom: 40px;
}
</style>
