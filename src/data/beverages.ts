import { DishCategory, type Beverage } from '@/types/menu'

export const beverages: Beverage[] = [
  { id: 'fresh-oj', name: 'Fresh Orange Juice', price: 6.50, category: DishCategory.Beverage },
  { id: 'coca-cola', name: 'Coca Cola', price: 4.00, category: DishCategory.Beverage },
  { id: 'sparkling-water', name: 'Sparkling Water', price: 4.50, category: DishCategory.Beverage },
  { id: 'boxed-water', name: 'Boxed Water', price: 4.25, category: DishCategory.Beverage },
  { id: 'cold-brew', name: 'Cold Brew Coffee', price: 6.00, category: DishCategory.Beverage },
  { id: 'hot-coffee', name: 'Hot Coffee', price: 3.00, category: DishCategory.Beverage },
]
