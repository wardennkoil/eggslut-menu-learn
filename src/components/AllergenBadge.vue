<template>
  <span class="allergen-badge" :class="`allergen-${allergen.toLowerCase()}`">
    {{ allergen }}
  </span>
</template>

<script setup lang="ts">
import type { Allergen } from '@/types/menu'

defineProps<{
  allergen: Allergen
}>()
</script>

<style scoped>
.allergen-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.allergen-wheat { background: var(--color-allergen-wheat); }
.allergen-dairy { background: var(--color-allergen-dairy); }
.allergen-eggs { background: var(--color-allergen-eggs); }
.allergen-nuts { background: var(--color-allergen-nuts); }
.allergen-soy { background: var(--color-allergen-soy); }
</style>
