<template>
  <div
    class="plating-crop"
    :style="containerStyle"
    role="img"
    :aria-label="region.label"
  >
    <img
      src="/images/plating-guide.jpg"
      alt=""
      class="plating-full"
      :style="imageStyle"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SpriteRegion } from '@/types/menu'

const props = withDefaults(defineProps<{
  region: SpriteRegion
  size?: number
}>(), {
  size: 200,
})

const containerStyle = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
}))

const imageStyle = computed(() => {
  const cols = 4
  const imgWidthPx = props.size * cols
  const imgHeightPx = imgWidthPx * (1280 / 960)

  return {
    width: `${imgWidthPx}px`,
    height: `${imgHeightPx}px`,
    top: `-${(props.region.topPct / 100) * imgHeightPx}px`,
    left: `-${(props.region.leftPct / 100) * imgWidthPx}px`,
  }
})
</script>

<style scoped>
.plating-crop {
  overflow: hidden;
  position: relative;
  border-radius: var(--radius);
  background: #f0f0f0;
  flex-shrink: 0;
}

.plating-full {
  position: absolute;
  max-width: none;
}
</style>
