import type { SideItem } from '@/types/menu'

export const sideItems: SideItem[] = [
  { id: 'side-bacon', name: 'Side Bacon', garnish: 'no garnish', plating: { gridRow: 2, gridCol: 3 } },
  { id: 'side-turkey-sausage', name: 'Side Turkey Sausage', garnish: 'chives', plating: { gridRow: 3, gridCol: 0 } },
  { id: 'side-avocado', name: 'Side Avocado', garnish: 'light salt', plating: { gridRow: 3, gridCol: 1 } },
  { id: 'side-burger-patty', name: 'Side Burger Patty', garnish: 'no garnish', plating: { gridRow: 3, gridCol: 2 } },
  { id: 'side-gaucho-steak', name: 'Side Gaucho Steak', garnish: 'no garnish', plating: { gridRow: 3, gridCol: 3 } },
  { id: 'side-egg', name: 'Side Egg', garnish: 'chives', plating: { gridRow: 4, gridCol: 0 } },
  { id: 'side-scrambled-egg', name: 'Side Scrambled Egg', garnish: 'chives', plating: { gridRow: 4, gridCol: 1 } },
  { id: 'side-egg-salad', name: 'Side Egg Salad', garnish: 'chives', plating: { gridRow: 4, gridCol: 2 } },
]
