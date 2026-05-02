import { ref, computed } from 'vue'
import type { Dish } from '@/types/menu'
import { FlashcardMode } from '@/types/menu'
import { shuffle as shuffleArray } from './useShuffle'

export function useFlashcards(allDishes: Dish[]) {
  const deck = ref<Dish[]>([...allDishes])
  const currentIndex = ref(0)
  const isFlipped = ref(false)
  const mode = ref<FlashcardMode>(FlashcardMode.NameToDetails)

  const currentDish = computed(() => deck.value[currentIndex.value])
  const progress = computed(() => ({
    current: currentIndex.value + 1,
    total: deck.value.length,
  }))
  const isFirst = computed(() => currentIndex.value === 0)
  const isLast = computed(() => currentIndex.value === deck.value.length - 1)

  function next() {
    if (currentIndex.value < deck.value.length - 1) {
      currentIndex.value++
      isFlipped.value = false
    }
  }

  function prev() {
    if (currentIndex.value > 0) {
      currentIndex.value--
      isFlipped.value = false
    }
  }

  function flip() {
    isFlipped.value = !isFlipped.value
  }

  function shuffleDeck() {
    deck.value = shuffleArray(deck.value)
    currentIndex.value = 0
    isFlipped.value = false
  }

  function setMode(m: FlashcardMode) {
    mode.value = m
    isFlipped.value = false
  }

  function reset() {
    currentIndex.value = 0
    isFlipped.value = false
  }

  return {
    deck,
    currentDish,
    currentIndex,
    isFlipped,
    mode,
    progress,
    isFirst,
    isLast,
    next,
    prev,
    flip,
    shuffleDeck,
    setMode,
    reset,
  }
}
