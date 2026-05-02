<template>
  <div class="container flashcard-page">
    <h1 class="page-title">Flashcards</h1>

    <div class="mode-toggle">
      <button
        class="btn btn-outline"
        :class="{ active: mode === FlashcardMode.NameToDetails }"
        @click="setMode(FlashcardMode.NameToDetails)"
      >
        Name &rarr; Details
      </button>
      <button
        class="btn btn-outline"
        :class="{ active: mode === FlashcardMode.DetailsToName }"
        @click="setMode(FlashcardMode.DetailsToName)"
      >
        Details &rarr; Name
      </button>
    </div>

    <ProgressBar :current="progress.current" :total="progress.total" />

    <div class="card-area">
      <FlashCard :is-flipped="isFlipped" @flip="flip">
        <template #front>
          <template v-if="mode === FlashcardMode.NameToDetails">
            <PlatingImage v-if="currentRegion" :region="currentRegion" :size="120" />
            <h2 class="fc-dish-name">{{ currentDish.name }}</h2>
            <span class="fc-category">{{ currentDish.category }}</span>
            <p class="fc-hint">Tap to reveal details</p>
          </template>
          <template v-else>
            <h3 class="fc-label">What dish has these ingredients?</h3>
            <ul class="fc-ingredient-list">
              <li v-for="ing in currentDish.ingredients" :key="ing">{{ ing }}</li>
            </ul>
            <span class="fc-category">{{ currentDish.category }}</span>
            <p class="fc-hint">Tap to reveal</p>
          </template>
        </template>

        <template #back>
          <template v-if="mode === FlashcardMode.NameToDetails">
            <h3 class="fc-label">Ingredients</h3>
            <ul class="fc-ingredient-list">
              <li v-for="ing in currentDish.ingredients" :key="ing">{{ ing }}</li>
            </ul>
            <div v-if="currentDish.allergenInfo" class="fc-allergens">
              <h4>Allergens</h4>
              <div class="fc-badges">
                <AllergenBadge
                  v-for="a in currentDish.allergenInfo.allergens"
                  :key="a"
                  :allergen="a"
                />
              </div>
              <p v-if="currentDish.allergenInfo.notes" class="fc-note">
                {{ currentDish.allergenInfo.notes }}
              </p>
            </div>
            <div v-if="currentDish.prices.length" class="fc-price">
              <span v-for="p in currentDish.prices" :key="p.label">
                {{ p.label }}: ${{ p.price.toFixed(2) }}
              </span>
            </div>
          </template>
          <template v-else>
            <PlatingImage v-if="currentRegion" :region="currentRegion" :size="120" />
            <h2 class="fc-dish-name">{{ currentDish.name }}</h2>
            <div v-if="currentDish.allergenInfo" class="fc-allergens">
              <div class="fc-badges">
                <AllergenBadge
                  v-for="a in currentDish.allergenInfo.allergens"
                  :key="a"
                  :allergen="a"
                />
              </div>
            </div>
          </template>
        </template>
      </FlashCard>
    </div>

    <div class="card-controls">
      <button class="btn btn-outline" :disabled="isFirst" @click="prev">&larr; Prev</button>
      <button class="btn btn-primary" @click="flip">Flip</button>
      <button class="btn btn-outline" :disabled="isLast" @click="next">Next &rarr;</button>
    </div>

    <div class="card-actions">
      <button class="btn btn-secondary" @click="shuffleDeck">Shuffle Deck</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { FlashcardMode } from '@/types/menu'
import { dishes } from '@/data/dishes'
import { getRegionById } from '@/data/platingMap'
import { useFlashcards } from '@/composables/useFlashcards'
import FlashCard from '@/components/FlashCard.vue'
import PlatingImage from '@/components/PlatingImage.vue'
import AllergenBadge from '@/components/AllergenBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const {
  currentDish,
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
} = useFlashcards(dishes)

const currentRegion = computed(() =>
  currentDish.value.plating ? getRegionById(currentDish.value.id) : undefined
)
</script>

<style scoped>
.flashcard-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 20px;
  align-self: flex-start;
}

.mode-toggle {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.card-area {
  display: flex;
  justify-content: center;
  margin: 24px 0;
  width: 100%;
  max-width: 480px;
  min-height: 340px;
}

.card-controls {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.card-actions {
  margin-bottom: 24px;
}

.fc-dish-name {
  font-size: 24px;
  font-weight: 700;
  margin-top: 12px;
}

.fc-category {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 4px;
}

.fc-hint {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-top: 16px;
}

.fc-label {
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.fc-ingredient-list {
  text-align: left;
}

.fc-ingredient-list li {
  font-size: 14px;
  padding: 2px 0;
}

.fc-ingredient-list li::before {
  content: "\2022 ";
  color: var(--color-brand-yellow);
}

.fc-allergens {
  margin-top: 12px;
}

.fc-allergens h4 {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.fc-badges {
  display: flex;
  gap: 4px;
  justify-content: center;
}

.fc-note {
  font-size: 12px;
  color: var(--color-text-secondary);
  font-style: italic;
  margin-top: 4px;
}

.fc-price {
  margin-top: 12px;
  font-weight: 700;
  font-size: 16px;
}

.fc-price span {
  margin: 0 6px;
}
</style>
