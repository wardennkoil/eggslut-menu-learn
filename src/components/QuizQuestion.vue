<template>
  <div class="quiz-question">
    <p class="quiz-prompt">{{ question.prompt }}</p>

    <!-- Fill-blank: show context with ___ -->
    <p v-if="question.context" class="quiz-context">{{ question.context }}</p>

    <!-- Multiple Choice / Fill Blank: 4 buttons -->
    <div v-if="isMcOrFillBlank" class="quiz-options">
      <button
        v-for="(opt, i) in question.options"
        :key="opt.id"
        class="quiz-option"
        :class="optionClass(opt.id)"
        :disabled="answered"
        @click="selectOption(opt.id)"
      >
        <span class="option-letter">{{ letters[i] }}</span>
        <span class="option-text">{{ opt.text }}</span>
      </button>
    </div>

    <!-- True/False: 2 wide buttons -->
    <div v-else-if="question.answerFormat === 'true_false'" class="quiz-options quiz-options--tf">
      <button
        v-for="opt in question.options"
        :key="opt.id"
        class="quiz-option quiz-option--tf"
        :class="optionClass(opt.id)"
        :disabled="answered"
        @click="selectOption(opt.id)"
      >
        <span class="option-text">{{ opt.text }}</span>
      </button>
    </div>

    <!-- Select All: checkboxes + submit -->
    <div v-else class="quiz-options">
      <label
        v-for="opt in question.options"
        :key="opt.id"
        class="quiz-checkbox"
        :class="checkboxClass(opt.id)"
      >
        <input
          type="checkbox"
          :value="opt.id"
          v-model="localSelected"
          :disabled="answered"
        />
        <span>{{ opt.text }}</span>
      </label>
      <button
        v-if="!answered"
        class="btn btn-primary submit-btn"
        :disabled="localSelected.length === 0"
        @click="submitSelectAll"
      >
        Check Answer
      </button>
    </div>

    <!-- Feedback note -->
    <p v-if="answered && question.feedbackNote" class="quiz-feedback-note">
      {{ question.feedbackNote }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { QuizQuestion } from '@/types/menu'

const props = defineProps<{
  question: QuizQuestion
  answered: boolean
  selectedIds: string[]
}>()

const emit = defineEmits<{
  answer: [optionIds: string[]]
}>()

const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const localSelected = ref<string[]>([])

const isMcOrFillBlank = computed(() =>
  props.question.answerFormat === 'multiple_choice' ||
  props.question.answerFormat === 'fill_blank'
)

watch(() => props.question, () => {
  localSelected.value = []
})

function selectOption(optionId: string) {
  if (props.answered) return
  emit('answer', [optionId])
}

function submitSelectAll() {
  if (props.answered) return
  emit('answer', [...localSelected.value])
}

function optionClass(optionId: string) {
  if (!props.answered) return {}
  const isCorrect = props.question.correctOptionIds.includes(optionId)
  const isSelected = props.selectedIds.includes(optionId)
  return {
    correct: isCorrect,
    wrong: isSelected && !isCorrect,
    selected: isSelected,
  }
}

function checkboxClass(optionId: string) {
  if (!props.answered) return {}
  const isCorrect = props.question.correctOptionIds.includes(optionId)
  const isSelected = props.selectedIds.includes(optionId)
  return {
    'opt-correct': isCorrect && isSelected,
    'opt-wrong': isSelected && !isCorrect,
    'opt-missed': isCorrect && !isSelected,
  }
}
</script>

<style scoped>
.quiz-question {
  width: 100%;
  max-width: 600px;
}

.quiz-prompt {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
  line-height: 1.4;
}

.quiz-context {
  font-size: 15px;
  color: var(--color-text-secondary);
  background: var(--color-bg);
  padding: 12px 16px;
  border-radius: var(--radius);
  margin-bottom: 16px;
  line-height: 1.6;
  font-style: italic;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quiz-options--tf {
  flex-direction: row;
  gap: 12px;
}

.quiz-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-card-bg);
  font-size: 15px;
  text-align: left;
  transition: border-color 0.15s, background 0.15s;
}

.quiz-option:not(:disabled):hover {
  border-color: var(--color-brand-yellow);
}

.quiz-option--tf {
  flex: 1;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  padding: 16px;
}

.quiz-option.correct {
  border-color: var(--color-success);
  background: #f0fdf4;
}

.quiz-option.wrong {
  border-color: var(--color-error);
  background: #fef2f2;
}

.option-letter {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-bg);
  font-weight: 700;
  font-size: 13px;
  flex-shrink: 0;
}

.correct .option-letter {
  background: var(--color-success);
  color: white;
}

.wrong .option-letter {
  background: var(--color-error);
  color: white;
}

.option-text {
  flex: 1;
}

/* Checkbox styles for Select All */
.quiz-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-card-bg);
  cursor: pointer;
  font-size: 15px;
  transition: border-color 0.15s;
}

.quiz-checkbox:hover {
  border-color: var(--color-brand-yellow);
}

.quiz-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: var(--color-brand-yellow);
  flex-shrink: 0;
}

.opt-correct {
  border-color: var(--color-success);
  background: #f0fdf4;
}

.opt-wrong {
  border-color: var(--color-error);
  background: #fef2f2;
}

.opt-missed {
  border-color: var(--color-brand-yellow);
  background: #fffbeb;
}

.submit-btn {
  margin-top: 4px;
  align-self: flex-start;
}

.quiz-feedback-note {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-text-secondary);
  font-style: italic;
  padding: 8px 12px;
  background: #fffbeb;
  border-radius: var(--radius);
  border-left: 3px solid var(--color-brand-yellow);
}
</style>
