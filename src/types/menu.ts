export enum Allergen {
  Wheat = 'Wheat',
  Soy = 'Soy',
  Dairy = 'Dairy',
  Eggs = 'Eggs',
  Nuts = 'Nuts',
}

export enum DishCategory {
  Sandwich = 'Sandwich',
  Specialty = 'Specialty',
  Side = 'Side',
  Beverage = 'Beverage',
  Dessert = 'Dessert',
}

export interface AddOn {
  name: string
  price: number
}

export interface AllergenInfo {
  allergens: Allergen[]
  notes?: string
}

export interface PriceVariant {
  label: string
  price: number
}

export interface PlatingInfo {
  garnish?: string
  notes?: string
  gridRow: number
  gridCol: number
}

export interface Dish {
  id: string
  name: string
  category: DishCategory
  description: string
  ingredients: string[]
  prices: PriceVariant[]
  allergenInfo: AllergenInfo | null
  addOns: AddOn[]
  plating: PlatingInfo | null
  menuNotes?: string
}

export interface Beverage {
  id: string
  name: string
  price: number
  category: DishCategory.Beverage
}

export interface SideItem {
  id: string
  name: string
  garnish: string
  plating: PlatingInfo
}

export interface SpriteRegion {
  id: string
  label: string
  topPct: number
  leftPct: number
  widthPct: number
  heightPct: number
}

export type AnswerFormat = 'multiple_choice' | 'true_false' | 'select_all' | 'fill_blank'

export type QuizCountOption = 10 | 15 | 25 | 50 | 'unlimited'

export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  type: 'ingredient' | 'allergen' | 'price' | 'identify_dish' | 'allergen_safety'
  answerFormat: AnswerFormat
  prompt: string
  context?: string
  options: QuizOption[]
  correctOptionIds: string[]
  dishId?: string
  feedbackNote?: string
}

export enum FlashcardMode {
  NameToDetails = 'name_to_details',
  DetailsToName = 'details_to_name',
}
