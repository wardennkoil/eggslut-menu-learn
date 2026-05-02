<template>
  <div class="container home">
    <header class="home-header">
      <h1 class="home-title">eggslut <span>menu trainer</span></h1>
      <p class="home-subtitle">
        Learn every ingredient, allergen, price, and plating
      </p>
    </header>

    <div class="mode-grid">
      <router-link
        v-for="mode in modes"
        :key="mode.route"
        :to="mode.route"
        class="mode-card"
      >
        <span class="mode-icon">{{ mode.icon }}</span>
        <h2 class="mode-name">{{ mode.name }}</h2>
        <p class="mode-desc">{{ mode.desc }}</p>
      </router-link>
    </div>

    <div class="reference-section">
      <h3>Reference Materials</h3>
      <div class="reference-thumbs">
        <button
          v-for="ref in references"
          :key="ref.label"
          class="ref-thumb"
          @click="expanded = expanded === ref.label ? null : ref.label"
        >
          <img :src="ref.src" :alt="ref.label" />
          <span>{{ ref.label }}</span>
        </button>
      </div>
      <div v-if="expanded" class="ref-expanded">
        <img
          :src="references.find(r => r.label === expanded)!.src"
          :alt="expanded"
        />
        <button class="btn btn-outline" @click="expanded = null">Close</button>
      </div>
    </div>

    <footer class="home-footer">
      <p>All bread is made locally and delivered fresh daily</p>
      <p>Salad can be substituted on any sandwich at no extra charge</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const expanded = ref<string | null>(null)

const modes = [
  { name: 'Flashcards', icon: '~', route: '/flashcards', desc: 'Flip cards to test your recall' },
  { name: 'Quiz', icon: '?', route: '/quiz', desc: 'Multiple-choice, true/false, and more' },
]

const references = [
  { label: 'Menu', src: '/images/menu.jpg' },
  { label: 'Allergen Chart', src: '/images/allergen-table.jpg' },
  { label: 'Plating Guide', src: '/images/plating-guide.jpg' },
]
</script>

<style scoped>
.home-header {
  text-align: center;
  margin-bottom: 40px;
  padding-top: 20px;
}

.home-title {
  font-size: 36px;
  font-weight: 700;
}

.home-title span {
  color: var(--color-brand-yellow);
}

.home-subtitle {
  font-size: 16px;
  color: var(--color-text-secondary);
  margin-top: 8px;
}

.mode-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 48px;
}

.mode-card {
  background: var(--color-card-bg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  padding: 24px;
  transition: box-shadow 0.2s, transform 0.15s;
  border: 2px solid transparent;
}

.mode-card:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--color-brand-yellow);
  transform: translateY(-2px);
}

.mode-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--color-brand-yellow);
  border-radius: 50%;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
}

.mode-name {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 4px;
}

.mode-desc {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.reference-section {
  margin-bottom: 40px;
}

.reference-section h3 {
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  margin-bottom: 12px;
}

.reference-thumbs {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.ref-thumb {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px;
  border-radius: var(--radius);
  border: 2px solid var(--color-border);
  background: var(--color-card-bg);
  transition: border-color 0.15s;
}

.ref-thumb:hover {
  border-color: var(--color-brand-yellow);
}

.ref-thumb img {
  width: 120px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.ref-thumb span {
  font-size: 12px;
  font-weight: 600;
}

.ref-expanded {
  margin-top: 16px;
  text-align: center;
}

.ref-expanded img {
  max-width: 100%;
  max-height: 80vh;
  border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  margin-bottom: 12px;
}

.home-footer {
  text-align: center;
  padding: 16px;
  color: var(--color-text-secondary);
  font-size: 13px;
  border-top: 1px solid var(--color-border);
}

.home-footer p {
  margin-bottom: 4px;
}
</style>
