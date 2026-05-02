<template>
  <div class="flashcard-container" @click="$emit('flip')">
    <div class="flashcard" :class="{ flipped: isFlipped }">
      <div class="flashcard-face flashcard-front">
        <slot name="front" />
      </div>
      <div class="flashcard-face flashcard-back">
        <slot name="back" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  isFlipped: boolean
}>()

defineEmits<{
  flip: []
}>()
</script>

<style scoped>
.flashcard-container {
  perspective: 1000px;
  cursor: pointer;
  width: 100%;
  max-width: 480px;
  min-height: 320px;
}

.flashcard {
  position: relative;
  width: 100%;
  min-height: 320px;
  transition: transform 0.5s ease;
  transform-style: preserve-3d;
}

.flashcard.flipped {
  transform: rotateY(180deg);
}

.flashcard-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  background: var(--color-card-bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
}

.flashcard-back {
  transform: rotateY(180deg);
}
</style>
