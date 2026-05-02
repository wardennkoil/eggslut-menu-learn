import { ref, computed } from 'vue'
import type { Dish, QuizQuestion, QuizOption, Beverage, QuizCountOption } from '@/types/menu'
import { Allergen } from '@/types/menu'
import { shuffle, pickRandom, pickN } from './useShuffle'

let questionCounter = 0
function nextId(): string {
  return `q-${++questionCounter}`
}

function makeOption(text: string): QuizOption {
  return { id: `opt-${++questionCounter}`, text }
}

function getOtherIngredients(dishes: Dish[], dish: Dish): string[] {
  return [
    ...new Set(
      dishes
        .filter(d => d.id !== dish.id)
        .flatMap(d => d.ingredients)
        .filter(i => !dish.ingredients.includes(i))
    ),
  ]
}

function getUsedAllergens(dishes: Dish[]): Allergen[] {
  return [
    ...new Set(
      dishes
        .filter(d => d.allergenInfo)
        .flatMap(d => d.allergenInfo!.allergens)
    ),
  ]
}

// ── Multiple Choice Generators ──────────────────────────────────────

function generateIngredientQuestion(dishes: Dish[]): QuizQuestion {
  const eligible = dishes.filter(d => d.ingredients.length >= 3)
  const dish = pickRandom(eligible)
  const isNegative = Math.random() > 0.5
  const otherIngredients = getOtherIngredients(dishes, dish)

  if (isNegative && otherIngredients.length >= 1) {
    const wrongIngredient = pickRandom(otherIngredients)
    const distractors = pickN(dish.ingredients, 3)
    const correct = makeOption(wrongIngredient)
    const options = shuffle([correct, ...distractors.map(makeOption)])
    return {
      id: nextId(),
      type: 'ingredient',
      answerFormat: 'multiple_choice',
      prompt: `Which of these is NOT an ingredient in the ${dish.name}?`,
      options,
      correctOptionIds: [correct.id],
      dishId: dish.id,
    }
  } else {
    const correctIngredient = pickRandom(dish.ingredients)
    const distractors = pickN(otherIngredients, Math.min(3, otherIngredients.length))
    const correct = makeOption(correctIngredient)
    const options = shuffle([correct, ...distractors.map(makeOption)])
    return {
      id: nextId(),
      type: 'ingredient',
      answerFormat: 'multiple_choice',
      prompt: `Which of these IS an ingredient in the ${dish.name}?`,
      options,
      correctOptionIds: [correct.id],
      dishId: dish.id,
    }
  }
}

function generateAllergenQuestion(dishes: Dish[]): QuizQuestion {
  const allergenDishes = dishes.filter(d => d.allergenInfo !== null)
  const dish = pickRandom(allergenDishes)
  const dishAllergens = dish.allergenInfo!.allergens
  const allAllergens = Object.values(Allergen)
  const isNegative = Math.random() > 0.5
  const notAllergens = allAllergens.filter(a => !dishAllergens.includes(a))

  if (isNegative && notAllergens.length >= 1) {
    const correct = makeOption(pickRandom(notAllergens))
    const distractors = pickN(dishAllergens, Math.min(3, dishAllergens.length))
    const options = shuffle([correct, ...distractors.map(makeOption)])
    return {
      id: nextId(),
      type: 'allergen',
      answerFormat: 'multiple_choice',
      prompt: `Which allergen is NOT in the ${dish.name}?`,
      options,
      correctOptionIds: [correct.id],
      dishId: dish.id,
    }
  } else {
    const correct = makeOption(pickRandom(dishAllergens))
    const distractors = pickN(notAllergens, Math.min(3, notAllergens.length))
    const options = shuffle([correct, ...distractors.map(makeOption)])
    return {
      id: nextId(),
      type: 'allergen',
      answerFormat: 'multiple_choice',
      prompt: `Which allergen does the ${dish.name} contain?`,
      options,
      correctOptionIds: [correct.id],
      dishId: dish.id,
    }
  }
}

function generatePriceQuestion(dishes: Dish[], beverages: Beverage[]): QuizQuestion {
  const allPricedItems = [
    ...dishes.filter(d => d.prices.length > 0).map(d => ({ name: d.name, price: d.prices[0].price })),
    ...beverages.map(b => ({ name: b.name, price: b.price })),
  ]
  const item = pickRandom(allPricedItems)
  const correct = makeOption(`$${item.price.toFixed(2)}`)
  const otherPrices = [...new Set(allPricedItems.filter(i => i.price !== item.price).map(i => i.price))]
  const distractors = pickN(otherPrices, Math.min(3, otherPrices.length)).map(p => makeOption(`$${p.toFixed(2)}`))
  const options = shuffle([correct, ...distractors])
  return {
    id: nextId(),
    type: 'price',
    answerFormat: 'multiple_choice',
    prompt: `What is the price of the ${item.name}?`,
    options,
    correctOptionIds: [correct.id],
  }
}

function generateIdentifyDishQuestion(dishes: Dish[]): QuizQuestion {
  const eligible = dishes.filter(d => d.description.length > 20)
  const dish = pickRandom(eligible)
  const correct = makeOption(dish.name)
  const others = pickN(eligible.filter(d => d.id !== dish.id).map(d => d.name), 3)
  const options = shuffle([correct, ...others.map(makeOption)])
  return {
    id: nextId(),
    type: 'identify_dish',
    answerFormat: 'multiple_choice',
    prompt: `Which dish is this? "${dish.description}"`,
    options,
    correctOptionIds: [correct.id],
    dishId: dish.id,
  }
}

// ── True/False Generators ───────────────────────────────────────────

const tfOptions: QuizOption[] = [
  { id: 'true', text: 'True' },
  { id: 'false', text: 'False' },
]

function generateTrueFalseIngredient(dishes: Dish[]): QuizQuestion {
  const eligible = dishes.filter(d => d.ingredients.length >= 3)
  const dish = pickRandom(eligible)
  const isTrue = Math.random() > 0.5

  if (isTrue) {
    const ingredient = pickRandom(dish.ingredients)
    return {
      id: nextId(),
      type: 'ingredient',
      answerFormat: 'true_false',
      prompt: `The ${dish.name} contains ${ingredient}.`,
      options: [...tfOptions],
      correctOptionIds: ['true'],
      dishId: dish.id,
    }
  } else {
    const otherIngredients = getOtherIngredients(dishes, dish)
    const wrongIngredient = pickRandom(otherIngredients)
    return {
      id: nextId(),
      type: 'ingredient',
      answerFormat: 'true_false',
      prompt: `The ${dish.name} contains ${wrongIngredient}.`,
      options: [...tfOptions],
      correctOptionIds: ['false'],
      dishId: dish.id,
    }
  }
}

function generateTrueFalseAllergen(dishes: Dish[]): QuizQuestion {
  const allergenDishes = dishes.filter(d => d.allergenInfo !== null)
  const dish = pickRandom(allergenDishes)
  const dishAllergens = dish.allergenInfo!.allergens
  const allAllergens = Object.values(Allergen)
  const notAllergens = allAllergens.filter(a => !dishAllergens.includes(a))
  const isTrue = notAllergens.length === 0 || Math.random() > 0.5

  if (isTrue) {
    const allergen = pickRandom(dishAllergens)
    return {
      id: nextId(),
      type: 'allergen',
      answerFormat: 'true_false',
      prompt: `The ${dish.name} contains ${allergen}.`,
      options: [...tfOptions],
      correctOptionIds: ['true'],
      dishId: dish.id,
    }
  } else {
    const allergen = pickRandom(notAllergens)
    return {
      id: nextId(),
      type: 'allergen',
      answerFormat: 'true_false',
      prompt: `The ${dish.name} contains ${allergen}.`,
      options: [...tfOptions],
      correctOptionIds: ['false'],
      dishId: dish.id,
    }
  }
}

function generateTrueFalsePrice(dishes: Dish[], beverages: Beverage[]): QuizQuestion {
  const allPricedItems = [
    ...dishes.filter(d => d.prices.length > 0).map(d => ({ name: d.name, price: d.prices[0].price })),
    ...beverages.map(b => ({ name: b.name, price: b.price })),
  ]
  const item = pickRandom(allPricedItems)
  const isTrue = Math.random() > 0.5

  if (isTrue) {
    return {
      id: nextId(),
      type: 'price',
      answerFormat: 'true_false',
      prompt: `The ${item.name} costs $${item.price.toFixed(2)}.`,
      options: [...tfOptions],
      correctOptionIds: ['true'],
    }
  } else {
    const otherPrices = allPricedItems.filter(i => i.price !== item.price)
    const wrongPrice = pickRandom(otherPrices).price
    return {
      id: nextId(),
      type: 'price',
      answerFormat: 'true_false',
      prompt: `The ${item.name} costs $${wrongPrice.toFixed(2)}.`,
      options: [...tfOptions],
      correctOptionIds: ['false'],
    }
  }
}

// ── Select All That Apply Generators ────────────────────────────────

function generateSelectAllIngredients(dishes: Dish[]): QuizQuestion {
  const eligible = dishes.filter(d => d.ingredients.length >= 3)
  const dish = pickRandom(eligible)
  const otherIngredients = getOtherIngredients(dishes, dish)

  const realCount = Math.min(dish.ingredients.length, 4)
  const decoyCount = Math.min(otherIngredients.length, 4)
  const realIngredients = pickN(dish.ingredients, realCount)
  const decoys = pickN(otherIngredients, decoyCount)

  const correctOptions = realIngredients.map(makeOption)
  const decoyOptions = decoys.map(makeOption)
  const options = shuffle([...correctOptions, ...decoyOptions])

  return {
    id: nextId(),
    type: 'ingredient',
    answerFormat: 'select_all',
    prompt: `Select ALL ingredients in the ${dish.name}:`,
    options,
    correctOptionIds: correctOptions.map(o => o.id),
    dishId: dish.id,
  }
}

function generateSelectAllAllergens(dishes: Dish[]): QuizQuestion {
  const allergenDishes = dishes.filter(d => d.allergenInfo !== null)
  const dish = pickRandom(allergenDishes)
  const allAllergens = Object.values(Allergen)

  const options = allAllergens.map(a => ({ id: a, text: a }))
  const correctIds = dish.allergenInfo!.allergens.map(a => a as string)

  return {
    id: nextId(),
    type: 'allergen',
    answerFormat: 'select_all',
    prompt: `Select ALL allergens in the ${dish.name}:`,
    options,
    correctOptionIds: correctIds,
    dishId: dish.id,
    feedbackNote: dish.allergenInfo?.notes,
  }
}

function generateAllergenSafety(dishes: Dish[]): QuizQuestion {
  const allergenDishes = dishes.filter(d => d.allergenInfo !== null)
  const usedAllergens = getUsedAllergens(dishes)
  const allergen = pickRandom(usedAllergens)

  const selected = pickN(allergenDishes, Math.min(6, allergenDishes.length))
  const safeIds = selected.filter(d => !d.allergenInfo!.allergens.includes(allergen)).map(d => d.id)
  const unsafeIds = selected.filter(d => d.allergenInfo!.allergens.includes(allergen)).map(d => d.id)

  // Ensure at least 1 safe and 1 unsafe — retry if not
  if (safeIds.length === 0 || unsafeIds.length === 0) {
    return generateAllergenSafety(dishes)
  }

  const options = selected.map(d => ({ id: d.id, text: d.name }))

  let feedbackNote: string | undefined
  const slutInSelection = selected.find(d => d.id === 'slut')
  if (slutInSelection && allergen === Allergen.Wheat) {
    feedbackNote = 'Note: The Slut is safe without baguette (no Wheat), but unsafe with baguette.'
  }

  return {
    id: nextId(),
    type: 'allergen_safety',
    answerFormat: 'select_all',
    prompt: `A customer has a ${allergen} allergy. Which of these dishes are SAFE to serve?`,
    options,
    correctOptionIds: safeIds,
    feedbackNote,
  }
}

// ── Fill in the Blank Generator ─────────────────────────────────────

function generateFillBlank(dishes: Dish[]): QuizQuestion {
  const eligible = dishes.filter(d => d.ingredients.length >= 3)
  const dish = pickRandom(eligible)

  const blankIndex = Math.floor(Math.random() * dish.ingredients.length)
  const blankedIngredient = dish.ingredients[blankIndex]

  const contextParts = dish.ingredients.map((ing, i) => i === blankIndex ? '___' : ing)
  const context = `${dish.name}: ${contextParts.join(', ')}`

  const otherIngredients = getOtherIngredients(dishes, dish)
  const distractors = pickN(otherIngredients, Math.min(3, otherIngredients.length))

  const correct = makeOption(blankedIngredient)
  const options = shuffle([correct, ...distractors.map(makeOption)])

  return {
    id: nextId(),
    type: 'ingredient',
    answerFormat: 'fill_blank',
    prompt: 'Fill in the missing ingredient:',
    context,
    options,
    correctOptionIds: [correct.id],
    dishId: dish.id,
  }
}

// ── Question Generation ─────────────────────────────────────────────

function getAllGenerators(dishes: Dish[], beverages: Beverage[]) {
  return [
    () => generateIngredientQuestion(dishes),       // 0: MC ingredient
    () => generateTrueFalseIngredient(dishes),      // 1: T/F ingredient
    () => generateAllergenQuestion(dishes),         // 2: MC allergen
    () => generateTrueFalseAllergen(dishes),        // 3: T/F allergen
    () => generatePriceQuestion(dishes, beverages), // 4: MC price
    () => generateTrueFalsePrice(dishes, beverages),// 5: T/F price
    () => generateIdentifyDishQuestion(dishes),     // 6: MC identify dish
    () => generateSelectAllIngredients(dishes),     // 7: Select all ingredients
    () => generateSelectAllAllergens(dishes),       // 8: Select all allergens
    () => generateFillBlank(dishes),                // 9: Fill in blank
    () => generateAllergenSafety(dishes),           // 10: Allergen safety
    () => generateIngredientQuestion(dishes),       // 11: MC ingredient (extra)
  ]
}

export function generateQuizQuestions(
  dishes: Dish[],
  beverages: Beverage[],
  count: number
): QuizQuestion[] {
  const generators = getAllGenerators(dishes, beverages)
  const questions: QuizQuestion[] = []
  for (let i = 0; i < count; i++) {
    const gen = generators[i % generators.length]
    questions.push(gen())
  }
  return shuffle(questions)
}

// ── useQuiz Composable ──────────────────────────────────────────────

export function useQuiz(dishes: Dish[], beverages: Beverage[]) {
  const questions = ref<QuizQuestion[]>([])
  const currentIndex = ref(0)
  const answers = ref<Record<string, string[]>>({})
  const showingFeedback = ref(false)
  const mode = ref<'fixed' | 'unlimited'>('fixed')
  const ended = ref(false)
  const totalAnswered = ref(0)
  const started = ref(false)

  const generators = getAllGenerators(dishes, beverages)

  const currentQuestion = computed(() => questions.value[currentIndex.value])

  const isComplete = computed(() => {
    if (!started.value) return false
    if (mode.value === 'unlimited') return ended.value
    return currentIndex.value >= questions.value.length
  })

  const progress = computed(() => {
    if (mode.value === 'unlimited') {
      return { current: totalAnswered.value + 1, total: null as number | null }
    }
    return {
      current: Math.min(currentIndex.value + 1, questions.value.length),
      total: questions.value.length as number | null,
    }
  })

  const correctCount = computed(() => {
    let c = 0
    for (const q of questions.value) {
      const userAnswer = answers.value[q.id]
      if (userAnswer && arraysEqual(userAnswer, q.correctOptionIds)) {
        c++
      }
    }
    return c
  })

  const runningAccuracy = computed(() => {
    if (totalAnswered.value === 0) return 0
    return Math.round((correctCount.value / totalAnswered.value) * 100)
  })

  function startQuiz(count: QuizCountOption) {
    started.value = true
    ended.value = false
    totalAnswered.value = 0
    currentIndex.value = 0
    answers.value = {}
    showingFeedback.value = false

    if (count === 'unlimited') {
      mode.value = 'unlimited'
      questions.value = [generators[0]()]
    } else {
      mode.value = 'fixed'
      questions.value = generateQuizQuestions(dishes, beverages, count)
    }
  }

  function answer(optionIds: string[]) {
    if (!currentQuestion.value) return
    answers.value[currentQuestion.value.id] = optionIds
    showingFeedback.value = true
  }

  function next() {
    totalAnswered.value++
    if (mode.value === 'unlimited' && !ended.value) {
      const gen = generators[(totalAnswered.value) % generators.length]
      questions.value.push(gen())
    }
    currentIndex.value++
    showingFeedback.value = false
  }

  function endQuiz() {
    totalAnswered.value++
    ended.value = true
  }

  function reset() {
    started.value = false
    ended.value = false
    questions.value = []
    currentIndex.value = 0
    answers.value = {}
    showingFeedback.value = false
    totalAnswered.value = 0
  }

  return {
    questions,
    currentQuestion,
    currentIndex,
    answers,
    showingFeedback,
    isComplete,
    progress,
    correctCount,
    runningAccuracy,
    totalAnswered,
    mode,
    started,
    answer,
    next,
    startQuiz,
    endQuiz,
    reset,
  }
}

function arraysEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false
  const sorted1 = [...a].sort()
  const sorted2 = [...b].sort()
  return sorted1.every((v, i) => v === sorted2[i])
}
