<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { menu } from '../menu';
import burgerImg from '../assets/burger.png';

const open = ref(false);
const close = () => (open.value = false);
const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();

// пока меню открыто — страница под ним не скроллится
watch(open, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : '';
  if (v) window.addEventListener('keydown', onKey);
  else window.removeEventListener('keydown', onKey);
});
onBeforeUnmount(() => {
  document.documentElement.style.overflow = '';
  window.removeEventListener('keydown', onKey);
});
</script>

<template>
  <div class="mm">
    <button type="button" class="mm__btn" :aria-expanded="open" aria-controls="mm-panel" aria-label="Открыть меню" @click="open = true">
      <img :src="burgerImg" width="152" height="135" alt="" draggable="false" />
    </button>

    <Teleport to="body">
    <Transition name="mm">
      <div v-if="open" id="mm-panel" class="mm__panel" role="dialog" aria-modal="true" aria-label="Меню" @click.self="close">
        <button type="button" class="mm__close" aria-label="Закрыть меню" @click="close">
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" /></svg>
        </button>
        <nav aria-label="Меню">
          <ul class="mm__list">
            <li v-for="m in menu" :key="m.label">
              <a :href="m.href" :class="{ accent: m.accent }" @click="close">{{ m.label }}</a>
            </li>
          </ul>
        </nav>
        <p class="mm__contacts">
          Предложения: <a href="mailto:offers@slavanikiforov.com">offers@slavanikiforov.com</a><br />
          Выступления: <a href="tel:+77051970470">+7 705 197 04 70</a> (Kz)
        </p>
      </div>
    </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.mm {
  display: none;
}
@media (max-width: 1023px) {
  .mm {
    display: contents;
  }
}
.mm__btn,
.mm__close {
  position: absolute;
  top: 28px;
  right: var(--pad);
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: var(--teal);
  cursor: pointer;
}
.mm__close {
  position: fixed;
  top: 16px;
  right: 16px;
}
.mm__btn img {
  width: 28px;
  height: auto;
}
.mm__panel {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: var(--teal);
  color: var(--white);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 32px;
  padding: 80px var(--pad) 40px;
  overflow-y: auto;
}
.mm__close {
  z-index: 71;
  color: var(--white);
}
.mm__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
}
.mm__list a {
  font-family: var(--font);
  font-weight: 400;
  font-size: clamp(26px, 8vw, 40px);
  letter-spacing: 0.06em;
  text-decoration: none;
}
.mm__list .accent {
  color: #ffd2cf;
}
.mm__contacts {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.14em;
  line-height: 1.8;
}
.mm__contacts a {
  text-decoration: none;
}
.mm-enter-active,
.mm-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.mm-enter-from,
.mm-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
