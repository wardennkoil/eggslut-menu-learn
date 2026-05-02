import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/flashcards', name: 'flashcards', component: () => import('@/views/FlashcardView.vue') },
  { path: '/quiz', name: 'quiz', component: () => import('@/views/QuizView.vue') },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
