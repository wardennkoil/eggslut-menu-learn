<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="navbar-brand">eggslut</router-link>
      <div class="navbar-links">
        <router-link to="/flashcards" class="nav-link">Flashcards</router-link>
        <router-link to="/quiz" class="nav-link">Quiz</router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  background: var(--color-brand-black);
  z-index: 100;
  border-bottom: 3px solid var(--color-brand-yellow);
}

.navbar-inner {
  max-width: 1080px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 32px;
}

.navbar-brand {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-brand-white);
  letter-spacing: -0.5px;
}

.navbar-links {
  display: flex;
  gap: 4px;
  overflow-x: auto;
}

.nav-link {
  padding: 6px 12px;
  border-radius: var(--radius);
  font-size: 13px;
  font-weight: 600;
  color: var(--color-brand-white);
  opacity: 0.7;
  transition: opacity 0.15s, background 0.15s;
  white-space: nowrap;
}

.nav-link:hover {
  opacity: 1;
}

.nav-link.router-link-active {
  opacity: 1;
  background: var(--color-brand-yellow);
  color: var(--color-brand-black);
}
</style>
