import type { SpriteRegion } from '@/types/menu'

const HEADER_HEIGHT_PCT = 5.9
const GRID_HEIGHT_PCT = 94.1
const COLS = 4
const ROWS = 5
const COL_WIDTH_PCT = 100 / COLS
const ROW_HEIGHT_PCT = GRID_HEIGHT_PCT / ROWS

function makeRegion(id: string, label: string, row: number, col: number): SpriteRegion {
  return {
    id,
    label,
    topPct: HEADER_HEIGHT_PCT + row * ROW_HEIGHT_PCT,
    leftPct: col * COL_WIDTH_PCT,
    widthPct: COL_WIDTH_PCT,
    heightPct: ROW_HEIGHT_PCT,
  }
}

export const platingRegions: SpriteRegion[] = [
  // Row 0 — Sandwiches
  makeRegion('bacon-egg-cheese', 'Bacon, Egg & Cheese', 0, 0),
  makeRegion('sausage-egg-cheese', 'Sausage, Egg & Cheese', 0, 1),
  makeRegion('fairfax', 'Fairfax', 0, 2),
  makeRegion('egg-salad', 'Egg Salad', 0, 3),
  // Row 1 — Sandwiches + Specialty
  makeRegion('cheeseburger', 'Cheeseburger', 1, 0),
  makeRegion('gaucho', 'Gaucho', 1, 1),
  makeRegion('slut', 'Slut', 1, 2),
  makeRegion('no-bread-sub-salad', 'No Bread/Sub Salad', 1, 3),
  // Row 2 — Desserts + Sides
  makeRegion('salted-chocolate-chip-cookie', 'Salted Chocolate Chip Cookie', 2, 0),
  makeRegion('biscuit', 'Biscuit', 2, 1),
  makeRegion('side-salad', 'Side Salad', 2, 2),
  makeRegion('side-bacon', 'Side Bacon', 2, 3),
  // Row 3 — Sides
  makeRegion('side-turkey-sausage', 'Side Turkey Sausage', 3, 0),
  makeRegion('side-avocado', 'Side Avocado', 3, 1),
  makeRegion('side-burger-patty', 'Side Burger Patty', 3, 2),
  makeRegion('side-gaucho-steak', 'Side Gaucho Steak', 3, 3),
  // Row 4 — Sides + Multiple
  makeRegion('side-egg', 'Side Egg', 4, 0),
  makeRegion('side-scrambled-egg', 'Side Scrambled Egg', 4, 1),
  makeRegion('side-egg-salad', 'Side Egg Salad', 4, 2),
  makeRegion('multiple-items', 'Multiple Items', 4, 3),
]

export function getRegionById(id: string): SpriteRegion | undefined {
  return platingRegions.find(r => r.id === id)
}
